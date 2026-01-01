import { useEffect, useState } from "react";
import "./index.css";
import { MdEdit, MdDelete } from "react-icons/md";

function App() {
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("Pending");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);
  const addTask = () => {
    if (!task.trim()) return;

    if (editId !== null) {
      fetch(`http://127.0.0.1:5000/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task, status })
      })
        .then(() => {
          setTasks(tasks.map(t =>
            t.id === editId ? { ...t, title: task, status } : t
          ));
          setEditId(null);
        });
    } else {
      fetch("http://127.0.0.1:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task, status })
      })
        .then(() => fetch("http://127.0.0.1:5000/tasks"))
        .then(res => res.json())
        .then(data => setTasks(data));
    }

    setTask("");
    setStatus("Pending");
  };
  const editTask = (t) => {
    setTask(t.title);
    setStatus(t.status);
    setEditId(t.id);
  };
  const deleteTask = (id) => {
    fetch(`http://127.0.0.1:5000/tasks/${id}`, {
      method: "DELETE"
    })
      .then(() => setTasks(tasks.filter(t => t.id !== id)));
  };

  return (
    <div className="app-container">
      <h2>Todo List App</h2>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Started</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>

        <button onClick={addTask}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      <div className="task-list">
        {tasks.length === 0 && (
          <p style={{ textAlign: "center", opacity: 0.6 }}>
            No tasks added yet
          </p>
        )}

        {tasks.map((t) => (
          <div className="task-item" key={t.id}>
            <span className="task-title">{t.title}</span>

            <span className={`status ${t.status}`}>
              {t.status}
            </span>

            <button className="edit-btn" onClick={() => editTask(t)}>
              <MdEdit size={18} />
            </button>

            <button className="delete-btn" onClick={() => deleteTask(t.id)}>
              <MdDelete size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;
