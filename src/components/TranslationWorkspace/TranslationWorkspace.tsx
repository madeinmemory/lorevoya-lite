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
  SearchX,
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
  const [selectedStatus, setSelectedStatus] = useState("all");
  const query = searchQuery.toLowerCase().trim();
  const filteredEntries = sampleTranslations.filter((entry) => {
    const translation = entry.translations.find(
      (item) => item.language === selectedLanguage,
    );
    const status = translation?.status || "missing";

    const matchesStatus = selectedStatus === "all" || selectedStatus === status;

    const matchesSearch =
      entry.sourceText.toLowerCase().includes(query) ||
      entry.character.toLowerCase().includes(query) ||
      entry.key.toLowerCase().includes(query) ||
      (translation?.text || "").toLowerCase().includes(query);

    return matchesSearch && matchesStatus;
  });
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
            <select
              className="status-select"
              aria-label="Filter by status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="missing">Missing</option>
              <option value="reviewed">Reviewed</option>
              <option value="approved">Approved</option>
              <option value="outdated">Outdated</option>
            </select>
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
          <div className="translation-table-wrapper">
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
                {filteredEntries.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="translation-empty-state">
                        <SearchX size={32} />
                        <h3>No Entries Found</h3>
                        <p>Try adjusting your search or filters.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => {
                    const translation = entry.translations.find(
                      (item) => item.language === selectedLanguage,
                    );

                    const status = translation?.status || "missing";

                    return (
                      <tr key={entry.id}>
                        <td>{entry.key}</td>
                        <td>{entry.sourceText}</td>
                        <td>{entry.character ? entry.character : "-"}</td>
                        <td>{translation?.text || "Not translated"}</td>
                        <td>
                          <span className={`status-badge ${status}`}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
    </section>
  );
}

export default TranslationWorkspace;
