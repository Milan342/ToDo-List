function Task({ task, handleComplete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""} fade-in`}>
      <div className="task-content">
        <div
          className={`task-checkbox ${task.completed ? "checked" : ""}`}
          onClick={() => !task.completed && handleComplete(task.id)}
        ></div>
        <span className="task-text">{task.task}</span>
      </div>
      {!task.completed && (
        <button
          className="complete-btn"
          onClick={() => handleComplete(task.id)}
        >
          Complete
        </button>
      )}
    </li>
  );
}
export default Task;