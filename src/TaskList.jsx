import Task from "./Task";
function TaskList({ initialTasks, handleComplete }) {
  if (initialTasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <div className="empty-state-text">No tasks found</div>
        <div className="empty-state-subtext">Add a new task to get started</div>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {initialTasks.map((task) => (
        <Task key={task.id} task={task} handleComplete={handleComplete} />
      ))}
    </ul>
  );
}
export default TaskList;