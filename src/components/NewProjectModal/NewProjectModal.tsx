import "./NewProjectModal.css";
import { X } from "lucide-react";
import { useState } from "react";
import type { Project } from "../../types/project";

interface NewProjectModalProps {
  onClose: () => void;
  onCreate: (newProject: Project) => void;
}

const availableLanguages = [
  "English",
  "Japanese",
  "Spanish",
  "French",
  "German",
  "Korean",
  "Portuguese",
  "Chinese",
];

function NewProjectModal({ onClose, onCreate }: NewProjectModalProps) {
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [step, setStep] = useState(1);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  function toggleLanguage(language: string) {
    setSelectedLanguages((previous) => {
      if (previous.includes(language)) {
        return previous.filter((item) => item !== language);
      } else {
        return [...previous, language];
      }
    });
  }
  function createProject() {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: projectName.trim(),
      description: projectDescription.trim(),
      progress: 0,
      languages: selectedLanguages,
      entries: 0,
    };
    onCreate(newProject);
  }
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Create New Project</h2>
          <button
            className="close-button"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>
        <p>Set up your localization workspace.</p>
        <div className="modal-form">
          <div className="step-indicator">
            <div className={`step ${step === 1 ? "active" : ""}`}>1</div>
            <div className={`step ${step === 2 ? "active" : ""}`}>2</div>
            <span>Step {step} of 2</span>
          </div>
          {step === 1 && (
            <>
              <div className="form-group">
                <label htmlFor="project-name">Project Name</label>
                <input
                  id="project-name"
                  type="text"
                  placeholder="Enter your project name..."
                  value={projectName}
                  onChange={(event) => setProjectName(event.target.value)}
                ></input>
              </div>

              <div className="form-group">
                <label htmlFor="project-description">Description</label>
                <textarea
                  id="project-description"
                  rows={4}
                  placeholder="Describe your game..."
                  value={projectDescription}
                  onChange={(event) =>
                    setProjectDescription(event.target.value)
                  }
                ></textarea>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Target Languages</h3>
              <p>Select the languages you want to translate your game into.</p>
              <p>{selectedLanguages.length} languages selected</p>
              <div className="language-grid">
                {availableLanguages.map((language) => (
                  <button
                    className={`language-button ${selectedLanguages.includes(language) ? "selected" : ""}`}
                    key={language}
                    type="button"
                    aria-pressed={selectedLanguages.includes(language)}
                    onClick={() => toggleLanguage(language)}
                  >
                    {language}
                  </button>
                ))}
              </div>
              <p>More Languages will be added! Stay Tuned!</p>
            </>
          )}

          <div className="modal-actions">
            <button
              className="cancel-button"
              aria-label="Cancel modal"
              onClick={step === 1 ? onClose : () => setStep(1)}
            >
              {step === 1 ? "Cancel" : "Back"}
            </button>
            <button
              className="nextstep-button"
              aria-label="Nextstep modal"
              onClick={step === 1 ? () => setStep(2) : createProject}
              disabled={
                step === 1
                  ? projectName.trim() === ""
                  : selectedLanguages.length === 0
              }
            >
              {step === 1 ? "Next Step" : "Create Project"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewProjectModal;
