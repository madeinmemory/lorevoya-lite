import "./TranslationWorkspace.css";
import type { Project } from "../../types/project";
import { ArrowLeft } from "lucide-react";

interface TranslationWorkspaceProps {
  project: Project;
  onBack: () => void;
}

function TranslationWorkspace({ project, onBack }: TranslationWorkspaceProps) {
  return (
    <section className="translation-workspace">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      <div className="workspace-header">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
    </section>
  );
}

export default TranslationWorkspace;
