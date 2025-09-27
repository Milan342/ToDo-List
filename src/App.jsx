import { useState, useMemo } from "react";
import "./index.css";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

const initialTodos = [
  { id: 1, task: "Buy groceries", completed: false },
  { id: 2, task: "Finish React project", completed: true },
  { id: 3, task: "Clean the house", completed: false },
  { id: 4, task: "Read 10 pages of a book", completed: false },
  { id: 5, task: "Go for a walk", completed: true },
];

function App() {
  const [tasks, setTasks] = useState(initialTodos);
  const [option, setOption] = useState("all");

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed === true),
    [tasks]
  );

  const incompleteTasks = useMemo(
    () => tasks.filter((task) => task.completed === false),
    [tasks]
  );

  function addNewTask(task) {
    setTasks((prevTasks) => [...prevTasks, task]);
  }

  function handleComplete(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  }

  const currentTasks = useMemo(() => {
    switch (option) {
      case "all":
        return tasks.sort((a, b) => a.completed - b.completed); // Incomplete first, completed last
      case "complete":
        return completedTasks;
      case "incomplete":
        return incompleteTasks;
      default:
        return incompleteTasks;
    }
  }, [option, tasks, completedTasks, incompleteTasks]);

  return (
    <div className="todo-app">
      <div className="app-header">
        <h1 className="app-title">Todo List</h1>
        <p className="app-subtitle">Stay organized and productive</p>
      </div>

      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">{tasks.length}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{completedTasks.length}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{incompleteTasks.length}</div>
            <div className="stat-label">Remaining</div>
          </div>
        </div>
      </div>

      <TaskForm addNewTask={addNewTask} option={option} setOption={setOption} />
      <TaskList initialTasks={currentTasks} handleComplete={handleComplete} />
    </div>
  );
}


export default App;
