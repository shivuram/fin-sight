const TaskFilters = () => {
  return (
    <div className="task-filter-section">
      <h3>Filters</h3>

      <div className="task-filter-controls">
        <label htmlFor="filter-priority">
          Filter By Priority
          <select id="filter-priority">
            <option value="">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>

        <label htmlFor="filter-status">
          Filter By Status
          <select id="filter-status">
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <button className="task-reset-button">Reset</button>
      </div>

      <input
        type="text"
        placeholder="Search tasks..."
        className="search task-search"
      />
    </div>
  );
};

export default TaskFilters;
