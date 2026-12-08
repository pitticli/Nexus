import { useState } from "react";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";
import { useNexus } from "../context/NexusContext";

function TasksSection() {
  const { tasks, setTasks } = useNexus();

  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  function handleToggle(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function handleSaveTask(formData) {
    if (editingTask) {
      // UPDATE
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTask.id
            ? { ...task, ...formData }
            : task
        )
      );
    } else {
      // CREATE
      const newTask = {
        id: Date.now(),
        ...formData,
        completed: false,
      };

      setTasks((currentTasks) => [...currentTasks, newTask]);
    }

    setShowForm(false);
    setEditingTask(null);
  }

  function handleDeleteTask(taskId) {
    // DELETE
      const confirmed = window.confirm(
        "Are you sure you want to delete this task?"
      );
      if (!confirmed) return;
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  }

  function handleEditTask(task) {
    setEditingTask(task);
    setShowForm(true);
  }

  function handleCreateTask() {
    setEditingTask(null);
    setShowForm(true);
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <section className="tasks-section">
      <div className="section-heading">
        <div>
          <h2>My Tasks</h2>
          <p>Keep track of your daily activities</p>
        </div>

        <button
          className="form-submit"
          onClick={handleCreateTask}
        >
          + Add Task
        </button>
      </div>

      <div className="task-filters">
        {["All", "Active", "Completed"].map((item) => (
          <button
            key={item}
            className={`filter-button ${filter === item ? "active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {showForm && (
        <TaskForm
          key={editingTask?.id ?? "new"}
          initialData={editingTask}
          onSave={handleSaveTask}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}

      <div className="tasks-list">
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        ))}

        {filteredTasks.length === 0 && (
          <p className="empty-tasks">No tasks found.</p>
        )}
      </div>
    </section>
  );
}

export default TasksSection;