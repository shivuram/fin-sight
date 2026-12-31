const TaskForm = () => {
  return (
    <div className="task-form-section">
      <h3>Add your Tasks</h3>

      <label htmlFor="title">Title</label>
      <input id="title" name="title" type="text" className="text" />

      <label htmlFor="description">Description</label>
      <input id="description" name="description" type="text" className="text" />

      <label htmlFor="priority">Priority</label>
      <select id="priority">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <label htmlFor="task-status">Status</label>
      <select id="task-status">
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <button className="task-submit-button">Submit</button>
    </div>
  );
};

export default TaskForm;
