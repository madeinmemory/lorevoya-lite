import "./NewProjectModal.css";
import { X } from "lucide-react";
import { useState } from "react";

interface NewProjectModalProps {
  onClose: () => void;
}

function NewProjectModal({ onClose }: NewProjectModalProps) {
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [step, setStep] = useState(1);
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
            <span>Step {step} of 2</span>
          </div>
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
              onChange={(event) => setProjectDescription(event.target.value)}
            ></textarea>
          </div>
          <div className="modal-actions">
            <button
              className="cancel-button"
              aria-label="Cancel modal"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="nextstep-button" aria-label="Nextstep modal">
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewProjectModal;
