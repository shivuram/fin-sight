import { useContext } from "react";
import "../../styles/form.css";
import TaskFilters from "./components/TaskFilters";
import TaskForm from "./components/TaskForm";
import TaskSummary from "./components/TaskSummary";
import { TaskManagementContext } from "../../contexts/TaskManagementContext";

const TaskManagementDashboard = () => {
  const { state, dispatch } = useContext(TaskManagementContext);

  console.log("state", state);

  const deleteTask = (id) => {
    dispatch({
      type: "DELETE_TASK",
      payload: { id: id },
    });
  };

  return (
    <div className="task-dashboard">
      <h2>Task Management Dashboard</h2>

      <div className="task-layout">
        <aside className="task-sidebar">
          <TaskForm />
          <TaskFilters />
          <TaskSummary task={state} />
        </aside>

        <main className="task-list">
          {state.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-card-header">
                <h3>{task.title}</h3>
                <span
                  className={`task-priority priority-${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>
              </div>

              <p className="task-description">{task.description}</p>

              <div className="task-card-actions">
                <label>
                  Status
                  <select
                    id={`status-${task.id}`}
                    defaultValue={task.status.toLowerCase()}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </label>

                <div className="task-buttons">
                  <button className="task-edit-button">Edit</button>
                  <button
                    className="task-delete-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};

export default TaskManagementDashboard;
