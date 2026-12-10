import "./ProjectDashboard.css";
import ProjectCard from "../ProjectCard/ProjectCard";
import NewProjectModal from "../NewProjectModal/NewProjectModal";
import { Search } from "lucide-react";
import { useState } from "react";
import { SearchX, Plus } from "lucide-react";
import type { Project } from "../../types/project";
import TranslationWorkspace from "../TranslationWorkspace/TranslationWorkspace";

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Kingdom of Ash",
    description: "Dark fantasy role-playing game.",
    progress: 78,
    languages: ["Japanese", "French", "Spanish", "German"],
    entries: 1248,
  },
  {
    id: "2",
    name: "The Last Horizon",
    description: "Sci-fi adventure game.",
    progress: 45,
    languages: ["Japanese", "French", "Spanish", "German"],
    entries: 876,
  },
];

function ProjectDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const normalizedQuery = searchQuery.toLowerCase().trim();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery),
  );
  function handleCreateProject(newProject: Project) {
    setProjects((previous) => [...previous, newProject]);
    setIsModalOpen(false);
  }
  if (activeProject !== null) {
    return (
      <TranslationWorkspace
        project={activeProject}
        onBack={() => setActiveProject(null)}
      />
    );
  }
  return (
    <section className="project-dashboard">
      <div className="dashboard-header">
        <div className="dashboard-heading">
          <h1>Your Projects</h1>
          <p>
            Manage every line, language, and story in one focused workspace.
          </p>
        </div>
        <div className="dashboard-heading">
          <button
            className="new-project-button"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={18} />
            New Project
          </button>
        </div>
      </div>
      <div className="project-search">
        <input
          className="search-input"
          type="text"
          aria-label="Search projects"
          placeholder="Search your projects..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
        <Search size={18} />
      </div>
      <div className="project-grid">
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <SearchX size={32} />
            <h2>No projects found.</h2>
            <p>Try searching with a different keyword.</p>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              name={project.name}
              description={project.description}
              progress={project.progress}
              languages={project.languages.length}
              entries={project.entries}
              onOpen={() => setActiveProject(project)}
            />
          ))
        )}
      </div>
      {isModalOpen && (
        <NewProjectModal
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateProject}
        />
      )}
    </section>
  );
}

export default ProjectDashboard;
