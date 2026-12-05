import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Copy, ExternalLink } from "lucide-react";
import PageLayout from "../components/pages/PageLayout";
import { researchPublication } from "../data/portfolioData";
import { projects } from "../data/projects";
import { PAGE_COPY, RESEARCH_FACTS, RESUME_IDENTITY } from "../data/pageContent";

export default function ResearchPage() {
  const { label, title, intro, cta } = PAGE_COPY.research;
  const [copied, setCopied] = useState(false);

  const iGazeProject = projects.find((p) => p.id === "igaze");
  const iGazeRepo = iGazeProject?.links?.[0]?.href;

  const overallFinding = researchPublication.keyFindings?.[0];
  const taskFindings = researchPublication.keyFindings?.slice(1) || [];

  const handleCopyCitation = () => {
    try {
      navigator.clipboard.writeText(RESEARCH_FACTS.citation);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = RESEARCH_FACTS.citation;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageLayout label={label} title={title} intro={intro} cta={cta}>
      {/* Citation & Author Record */}
      <section className="subpage-panel" aria-labelledby="res-citation-heading">
        <div className="subpage-res-meta-row">
          <span className="subpage-badge">{RESEARCH_FACTS.role}</span>
          <span className="subpage-badge subpage-badge--subtle">
            {researchPublication.volume}
          </span>
        </div>

        <h2 id="res-citation-heading" className="subpage-res-title">
          {researchPublication.title}
        </h2>

        <div className="subpage-citation-box" aria-label="Full bibliographic citation">
          {RESEARCH_FACTS.citation}
        </div>

        <div className="subpage-res-actions">
          <button
            type="button"
            onClick={handleCopyCitation}
            className="subpage-btn subpage-btn--primary"
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check size={15} aria-hidden="true" />
                <span>Citation copied</span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                <span>Copy citation</span>
              </>
            )}
          </button>

          <a
            href={RESEARCH_FACTS.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="subpage-btn"
          >
            <span>DOI: {RESEARCH_FACTS.doi}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <a
            href={RESEARCH_FACTS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="subpage-btn"
          >
            <span>GitHub repository</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <a
            href={RESUME_IDENTITY.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="subpage-btn"
          >
            <span>ORCID: {RESUME_IDENTITY.orcidId}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <Link to="/projects/eeg" className="subpage-btn">
            <span>Engineering case study</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Abstract */}
      {researchPublication.abstract && (
        <section className="subpage-panel" aria-labelledby="res-abstract-heading">
          <p className="subpage-kicker">Summary</p>
          <h2 id="res-abstract-heading" className="subpage-section-head">
            Abstract
          </h2>
          <p className="subpage-prose">{researchPublication.abstract}</p>
        </section>
      )}

      {/* EEG Preprocessing & EEGNet Pipeline Diagram */}
      {researchPublication.pipelineSteps && researchPublication.pipelineSteps.length > 0 && (
        <section className="subpage-panel" aria-labelledby="res-pipeline-heading">
          <p className="subpage-kicker">Signal Processing &amp; Model Architecture</p>
          <h2 id="res-pipeline-heading" className="subpage-section-head">
            EEG preprocessing and EEGNet pipeline
          </h2>

          <ol className="subpage-pipeline-grid" aria-label="EEGNet pipeline stages">
            {researchPublication.pipelineSteps.map((s) => (
              <li key={s.step} className="subpage-pipeline-step">
                <span className="subpage-mono-tag">Stage {s.step}</span>
                <strong>{s.name}</strong>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Results by Task */}
      <section className="subpage-panel" aria-labelledby="res-results-heading">
        <p className="subpage-kicker">Evaluation Metrics</p>
        <h2 id="res-results-heading" className="subpage-section-head">
          Results by task
        </h2>

        {overallFinding && (
          <div className="subpage-overall-banner">
            <strong>{overallFinding.value}</strong>
            <span>
              {overallFinding.label} — {overallFinding.detail}
            </span>
          </div>
        )}

        <div className="subpage-task-grid">
          {taskFindings.map((task) => (
            <article key={task.label} className="subpage-task-card">
              <span className="subpage-task-score">{task.value}</span>
              <h3 className="subpage-task-name">{task.label}</h3>
              {task.detail && <p className="subpage-task-detail">{task.detail}</p>}
            </article>
          ))}
        </div>
      </section>

      {/* Separate Section: Ongoing, Not Published */}
      {researchPublication.ongoingGazeResearch && (
        <section
          className="subpage-panel subpage-ongoing-card"
          aria-labelledby="res-ongoing-heading"
        >
          <div className="subpage-res-meta-row">
            <span className="subpage-badge">Ongoing, not published</span>
          </div>

          <h2 id="res-ongoing-heading" className="subpage-section-head">
            {researchPublication.ongoingGazeResearch.title}
          </h2>
          <p className="subpage-prose">
            {researchPublication.ongoingGazeResearch.summary}
          </p>

          {iGazeProject && (
            <div className="subpage-ongoing-actions">
              {iGazeRepo && (
                <a
                  href={iGazeRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="subpage-btn"
                >
                  <span>Companion prototype: {iGazeProject.title} (GitHub)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </section>
      )}
    </PageLayout>
  );
}
