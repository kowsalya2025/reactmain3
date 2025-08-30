import React from "react";
import "./TaskItem.css";

function TaskItem({ taskName, isCompleted, onMarkDone }) {
  return (
    <div className="task-item">
      <span className={isCompleted ? "completed" : "not-completed"}>
        {taskName} : {isCompleted ? "✅ Completed" : "❌ Not Done"}
      </span>
      {!isCompleted && (
        <button onClick={onMarkDone}>Mark as Done</button>
      )}
    </div>
  );
}

export default TaskItem;
