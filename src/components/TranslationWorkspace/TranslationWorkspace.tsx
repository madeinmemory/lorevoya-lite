import "./TranslationWorkspace.css";
import type { Project } from "../../types/project";
import { sampleTranslations } from "../../data/sampleTranslations";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  FileText,
  Languages,
} from "lucide-react";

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
        <div className="workspace-stats">
          <div className="workspace-stat">
            <Languages size={20} />
            <span>Languages</span>
            <strong>{project.languages.length}</strong>
          </div>
          <div className="workspace-stat">
            <FileText size={20} />
            <span>Total Entries</span>
            <strong>{project.entries}</strong>
          </div>
          <div className="workspace-stat">
            <ChartNoAxesCombined size={20} />
            <span>Progress</span>
            <strong>{project.progress}%</strong>
          </div>
        </div>
        <div className="translation-entries">
          <h2></h2>
          <div className="translation-list">
            {sampleTranslations.map((entry) => (
              <div className="translation-entry" key={entry.id}>
                <span>{entry.key}</span>
                <p>{entry.sourceText}</p>
                <span>{entry.character}</span>
              </div>
            ))}
          </div>
        </div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
    </section>
  );
}

export default TranslationWorkspace;
