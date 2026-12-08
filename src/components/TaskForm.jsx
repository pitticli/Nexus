import { useState } from "react";

function TaskForm({ initialData, onSave, onCancel }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [project, setProject] = useState(initialData?.project ?? "");
  const [priority, setPriority] = useState(initialData?.priority ?? "Medium");
  const [dueDate, setDueDate] = useState(initialData?.dueDate ?? "");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !project.trim()) {
      return;
    }

    onSave({
      title: title.trim(),
      project: project.trim(),
      priority,
      dueDate,
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>{initialData ? "Edit task" : "Create task"}</h3>

      <label>
        Task name
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Design homepage"
          required
        />
      </label>

      <label>
        Project
        <input
          type="text"
          value={project}
          onChange={(event) => setProject(event.target.value)}
          placeholder="e.g. Website Redesign"
          required
        />
      </label>

      <label>
        Priority
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>

      <label>
        Due date
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </label>

      <div className="task-form-actions">
        <button type="button" className="form-cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="form-submit">
          {initialData ? "Save changes" : "Create task"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;