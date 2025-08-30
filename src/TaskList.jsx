import React, { useState } from "react";
import TaskItem from "./TaskItem.jsx";

function TaskList() {
  const [tasks, setTasks] = useState([
    { taskName: "Buy groceries", isCompleted: false },
    { taskName: "Finish React project", isCompleted: true },
    { taskName: "Read a book", isCompleted: false }
  ]);

  const markAsDone = (index) => {
    const newTasks = [...tasks];
    newTasks[index].isCompleted = true;
    setTasks(newTasks);
  };

  return (
    <div className="task-list">
      <h1>📝 My Tasks</h1>
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          taskName={task.taskName}
          isCompleted={task.isCompleted}
          onMarkDone={() => markAsDone(index)}
        />
      ))}
    </div>
  );
}

export default TaskList;
