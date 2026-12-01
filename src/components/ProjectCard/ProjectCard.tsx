import "./ProjectCard.css";

interface ProjectCardProps {
  name: string;
  description: string;
  progress: number;
  languages: number;
  entries: number;
}

function ProjectCard({
  name,
  description,
  progress,
  languages,
  entries,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <h2>{name}</h2>
      <p>{description}</p>
      <p>Progress: {progress}%</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p>Languages: {languages}</p>
      <p>Entries: {entries}</p>
    </article>
  );
}

export default ProjectCard;
