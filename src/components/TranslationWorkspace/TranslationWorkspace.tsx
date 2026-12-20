import "./TranslationWorkspace.css";
import type { Project } from "../../types/project";
import { sampleTranslations } from "../../data/sampleTranslations";
import { useState } from "react";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  FileText,
  Languages,
  Search,
} from "lucide-react";

interface TranslationWorkspaceProps {
  project: Project;
  onBack: () => void;
}

function TranslationWorkspace({ project, onBack }: TranslationWorkspaceProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    project.languages[0],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const query = searchQuery.toLowerCase().trim();
  const filteredEntries = sampleTranslations.filter(
    (entry) =>
      entry.sourceText.toLowerCase().includes(query) ||
      entry.character.toLowerCase().includes(query) ||
      entry.key.toLowerCase().includes(query),
  );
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
          <div className="translation-header">
            <div className="translation-search">
              <input
                className="translation-search-input"
                placeholder="Search entries..."
                onChange={(e) => setSearchQuery(e.target.value)}
                value={searchQuery}
                type="search"
                aria-label="Search translation entries"
              ></input>
              <Search size={20}></Search>
            </div>
            <h2>Translation Entries</h2>
            <select
              className="language-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            >
              {project.languages.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </div>
          <table className="translation-table">
            <thead>
              <tr>
                <th>String Key</th>
                <th>Source Text</th>
                <th>Character</th>
                <th>Translation</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map((entry) => {
                const translation = entry.translations.find(
                  (item) => item.language === selectedLanguage,
                  // Your condition goes here
                );
                const status = translation?.status || "missing";

                return (
                  <tr key={entry.id}>
                    <td>{entry.key}</td>
                    <td>{entry.sourceText}</td>
                    <td>{entry.character ? entry.character : "-"}</td>
                    <td>{translation?.text || "Not translated"}</td>
                    <td>
                      <span className={`status-badge ${status}`}>{status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
    </section>
  );
}

export default TranslationWorkspace;
