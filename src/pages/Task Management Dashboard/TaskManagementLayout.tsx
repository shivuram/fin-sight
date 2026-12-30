import { TaskManagementProvider } from "../../contexts/TaskManagementContext";
import TaskManagementDashboard from "./TaskManagementDashboard";

const TaskManagementLayout = () => {
  return (
    <div>
      <TaskManagementProvider>
        <TaskManagementDashboard />
      </TaskManagementProvider>
    </div>
  );
};

export default TaskManagementLayout;
