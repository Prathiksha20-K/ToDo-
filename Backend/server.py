from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="todolist"
)
cursor = db.cursor(dictionary=True)

@app.route("/tasks", methods=["GET"])
def get_tasks():
    cursor.execute("SELECT * FROM tasks")
    tasks = cursor.fetchall()
    return jsonify(tasks)

@app.route("/tasks", methods=["POST"])
def add_task():
    data = request.json
    title = data["title"]
    status = data["status"]

    cursor.execute(
        "INSERT INTO tasks (title, status) VALUES (%s, %s)",
        (title, status)
    )
    db.commit()

    return jsonify({"message": "Task added"})

@app.route("/tasks/<int:id>", methods=["PUT"])
def update_task(id):
    data = request.json
    title = data["title"]
    status = data["status"]

    cursor.execute(
        "UPDATE tasks SET title=%s, status=%s WHERE id=%s",
        (title, status, id)
    )
    db.commit()

    return jsonify({"message": "Task updated"})

@app.route("/tasks/<int:id>", methods=["DELETE"])
def delete_task(id):
    cursor.execute("DELETE FROM tasks WHERE id=%s", (id,))
    db.commit()

    return jsonify({"message": "Task deleted"})

if __name__ == "__main__":
    app.run(debug=True)
