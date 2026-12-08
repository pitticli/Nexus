import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function ProjectsSection() {
  return (
    <section className="projects-section">
      <div className="section-heading">
        <div>
          <h2>Project Overview</h2>
          <p>Track the progress of your projects</p>
        </div>

        <button className="view-all-button">View All</button>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;