import React from "react";

const TaskSummary = () => {
  return (
    <div className="task-summary">
      <h3>Summary</h3>
      <div className="task-summary-grid">
        <p>
          <span>Total Tasks</span>
          <strong>3</strong>
        </p>
        <p>
          <span>In Progress</span>
          <strong>3</strong>
        </p>
        <p>
          <span>Completed</span>
          <strong>3</strong>
        </p>
      </div>
    </div>
  );
};

export default TaskSummary;
