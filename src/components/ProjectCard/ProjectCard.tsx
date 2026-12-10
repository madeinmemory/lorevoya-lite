import "./ProjectCard.css";
import { Languages, FileText, ArrowRight } from "lucide-react";

interface ProjectCardProps {
  name: string;
  description: string;
  progress: number;
  languages: number;
  entries: number;
  onOpen: () => void;
}

function ProjectCard({
  name,
  description,
  progress,
  languages,
  entries,
  onOpen,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-banner" />
      <div className="project-card-content">
        <h2>{name}</h2>
        <p>{description}</p>
        <p>Progress: {progress}%</p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="project-stats">
          <div className="project-stat">
            <div className="stat-label">
              <Languages size={16} />
              <span>Languages</span>
            </div>
            <strong>{languages}</strong>
          </div>

          <div className="project-stat">
            <div className="stat-label">
              <FileText size={16} />
              <span>Entries</span>
            </div>
            <strong>{entries.toLocaleString("en-US")}</strong>
          </div>
        </div>
        <button className="workspace-button" onClick={onOpen}>
          Open Workspace
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
