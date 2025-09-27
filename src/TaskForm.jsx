import { useState } from "react";

function TaskForm({ addNewTask, option, setOption }) {
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (task === "") return;
    const newTask = {
      id: Date.now(), // Use timestamp for unique ID
      task: task,
      completed: false,
    };

    addNewTask(newTask);
    setTask("");
  }

  return (
    <div className="task-form">
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            className="task-input"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            ✓ Add Task
          </button>
          <select
            className="filter-select"
            value={option}
            onChange={(e) => setOption(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="incomplete">Incomplete</option>
            <option value="complete">Completed</option>
          </select>
        </div>
      </form>
    </div>
  );
}
export default TaskForm;