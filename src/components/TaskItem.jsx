function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <label className="task-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="custom-checkbox"></span>
      </label>

      <div className="task-details">
        <span className="task-title">{task.title}</span>
        <span className="task-project">{task.project}</span>
      </div>

      <span className="task-due-date">
        {task.dueDate || "No date"}
      </span>

      <span className={`task-priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>

      <div className="task-actions">
        <button type="button" onClick={() => onEdit(task)}>
          Edit
        </button>

        <button type="button" className="delete-task-button" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;