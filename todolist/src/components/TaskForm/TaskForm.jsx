import { useRef } from "react";
import "./TaskForm.css";

export default function TaskForm({ setShowForm, editTask, setTasks }) {
  const nameRef = useRef(null);
  const textRef = useRef(null);
  const statusRef = useRef(null);

  const createTask = async (e) => {
    try {
      const response = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nameRef.current.value,
          text: textRef.current.value,
          status: statusRef.current.value,
        }),
      });
      const res = await response.json();

      if (response.ok) {
        setTasks((prev) => [...prev, res.task]);
      } else {
        alert(res.message);
      }
      setShowForm(false);
    } catch (error) {
      console.log("Error creating task: ", error);
      alert("Error creating task");
    }
  };

  const updateTask = async (e) => {
    try {
      const response = await fetch(
        `http://localhost:3000/tasks/${editTask._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: nameRef.current.value,
            text: textRef.current.value,
            status: statusRef.current.value,
          }),
        },
      );
      const res = await response.json();

      if (response.ok) {
        setTasks((prev) =>
          prev.map((t) => (t._id === editTask._id ? res.task : t)),
        );
      } else {
        alert(res.message);
      }
      setShowForm(false);
    } catch (error) {
      console.log("Error updating task: ", error);
      alert("Error updating task");    
    }
  };

  return (
    <form className="task-form">
      <button
        type="button"
        className="close-form"
        onClick={() => setShowForm(false)}
      >
        X
      </button>

      <div className="task-input">
        <label htmlFor="name">Task name</label>
        <input
          ref={nameRef}
          type="text"
          id="name"
          placeholder="Name..."
          defaultValue={editTask ? editTask.name : ""}
        />
      </div>

      <div className="task-input">
        <label htmlFor="text">Task</label>
        <textarea
          ref={textRef}
          id="text"
          placeholder="Task..."
          defaultValue={editTask ? editTask.text : ""}
        ></textarea>
      </div>

      <div className="task-input">
        <select
          defaultValue={editTask ? editTask.status : "Pending"}
          ref={statusRef}
          className="status-task"
        >
          <option value="Pending">Pending</option>
          <option value="Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <button
        type="button"
        onClick={editTask ? updateTask : createTask}
        className="create-task"
      >
        {editTask ? "Update" : "Create"}
      </button>
    </form>
  );
}
