import "./ProjectDashboard.css";
import ProjectCard from "../ProjectCard/ProjectCard";

const projects = [
  {
    id: 1,
    name: "Kingdom of Ash",
    description: "Dark fantasy role-playing game.",
    progress: 78,
    languages: 4,
    entries: 1248,
  },
  {
    id: 2,
    name: "The Last Horizon",
    description: "Sci-fi adventure game.",
    progress: 45,
    languages: 3,
    entries: 876,
  },
];

function ProjectDashboard() {
  return (
    <section className="project-dashboard">
      <h1>Your Projects</h1>
      <p>Manage every line, language, and story in one focused workspace.</p>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            progress={project.progress}
            languages={project.languages}
            entries={project.entries}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectDashboard;
