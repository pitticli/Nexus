function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <span className="project-category">
          {project.category}
        </span>

        <span className={`project-status ${project.status === "Completed" ? "completed" : ""}`}>
          {project.status}
        </span>
      </div>

      <h3>{project.name}</h3>

      <div className="project-progress-info">
        <span>Progress</span>
        <strong>{project.progress}%</strong>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${project.progress}%`,
            backgroundColor: project.color,
          }}
        />
      </div>
    </article>
  );
}

export default ProjectCard;