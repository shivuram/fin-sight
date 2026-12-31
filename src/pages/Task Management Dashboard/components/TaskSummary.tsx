import { useMemo } from "react";

const TaskSummary = ({ task }) => {
  // TODO: Try derive these values via reduce method
  const { totalTasks, pendingTasks, progressingTasks, completedTasks } =
    useMemo(() => {
      const pendingTasks = task.filter((item) => {
        if (item.status === "pending") {
          return item;
        }
      });

      const progressingTasks = task.filter((item) => {
        if (item.status === "in-progress") {
          return item;
        }
      });

      const completedTasks = task.filter((item) => {
        if (item.status === "completed") {
          return item;
        }
      });

      return {
        totalTasks: task.length,
        pendingTasks: pendingTasks.length,
        progressingTasks: progressingTasks.length,
        completedTasks: completedTasks.length,
      };
    }, [task]);

  return (
    <div className="task-summary">
      <h3>Summary</h3>
      <div className="task-summary-grid">
        <p>
          <span>Total Tasks</span>
          <strong>{totalTasks}</strong>
        </p>
        <p>
          <span>Pending Tasks</span>
          <strong>{pendingTasks}</strong>
        </p>
        <p>
          <span>In Progress</span>
          <strong>{progressingTasks}</strong>
        </p>
        <p>
          <span>Completed</span>
          <strong>{completedTasks}</strong>
        </p>
      </div>
    </div>
  );
};

export default TaskSummary;
