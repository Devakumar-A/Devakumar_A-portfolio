import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import PageLayout from "../components/pages/PageLayout";
import NotFoundPage from "./NotFoundPage";
import { projects } from "../data/projects";
import { projectsList } from "../data/portfolioData";
import { CASE_STUDY_MAP, CASE_STUDY_SLUGS } from "../data/pageContent";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const meta = id ? CASE_STUDY_MAP[id] : undefined;

  // Detail pages exist strictly for the 7 projects with full case studies
  if (!meta) {
    return <NotFoundPage />;
  }

  const dk = projects.find((p) => p.id === meta.dkId);
  const pd = projectsList.find((p) => p.id === meta.portfolioId);

  if (!pd) {
    return <NotFoundPage />;
  }

  const currentIdx = CASE_STUDY_SLUGS.indexOf(id);
  const prevSlug =
    CASE_STUDY_SLUGS[(currentIdx - 1 + CASE_STUDY_SLUGS.length) % CASE_STUDY_SLUGS.length];
  const nextSlug = CASE_STUDY_SLUGS[(currentIdx + 1) % CASE_STUDY_SLUGS.length];
  const prevProject = CASE_STUDY_MAP[prevSlug];
  const nextProject = CASE_STUDY_MAP[nextSlug];

  // Parse "Step 1 ➔ Step 2 ➔ Step 3" architecture flow safely
  const architectureSteps = pd.architecture
    ? pd.architecture
        .split(/\s*(?:➔|->|→)\s*/g)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  // Hide generic GitHub profile fallback when treated as a live demo
  const realLiveDemo =
    pd.liveDemo && pd.liveDemo !== "https://github.com/Devakumar-A"
      ? pd.liveDemo
      : undefined;

  const techTags = Array.from(
    new Set([...(meta.tech || []), ...(pd.techStack || [])])
  );

  return (
    <PageLayout
      label={`${dk?.model ? `${dk.model} · ` : ""}${meta.category}`}
      title={meta.title}
      intro={meta.subtitle}
      cta={{
        heading: "Want to discuss this architecture or a Software Engineer role?",
        text: "Discuss a role or project",
        to: "/inquiry",
      }}
    >
      {/* Breadcrumb & Primary Links */}
      <div className="subpage-detail-topbar">
        <Link to="/projects" className="subpage-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>All projects</span>
        </Link>

        <div className="subpage-detail-actions">
          {meta.github && (
            <a
              href={meta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="subpage-btn subpage-btn--primary"
            >
              <span>GitHub repository</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {realLiveDemo && (
            <a
              href={realLiveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="subpage-btn"
            >
              <span>Live demo</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {meta.paperUrl && (
            <Link to="/research" className="subpage-btn">
              <BookOpen size={14} aria-hidden="true" />
              <span>Research paper</span>
            </Link>
          )}
        </div>
      </div>

      {/* Overview */}
      {pd.overview && (
        <section className="subpage-panel" aria-labelledby="case-overview">
          <p className="subpage-kicker">Summary</p>
          <h2 id="case-overview" className="subpage-section-head">
            Overview
          </h2>
          <p className="subpage-prose">{pd.overview}</p>
        </section>
      )}

      {/* Problem & Solution */}
      {(pd.problem || pd.solution) && (
        <section className="subpage-two-col" aria-label="Problem and engineering solution">
          {pd.problem && (
            <div className="subpage-panel">
              <p className="subpage-kicker">Challenge</p>
              <h2 className="subpage-section-head">Problem</h2>
              <p className="subpage-prose">{pd.problem}</p>
            </div>
          )}

          {pd.solution && (
            <div className="subpage-panel">
              <p className="subpage-kicker">Approach</p>
              <h2 className="subpage-section-head">Solution</h2>
              <p className="subpage-prose">{pd.solution}</p>
            </div>
          )}
        </section>
      )}

      {/* Architecture Pipeline Diagram */}
      {architectureSteps.length > 0 && (
        <section className="subpage-panel" aria-labelledby="case-arch">
          <p className="subpage-kicker">System Design</p>
          <h2 id="case-arch" className="subpage-section-head">
            Architecture
          </h2>
          <ol className="subpage-flow" aria-label="Architecture pipeline steps">
            {architectureSteps.map((step, idx) => (
              <li key={step + idx} className="subpage-flow-step">
                <span className="subpage-flow-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="subpage-flow-label">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Results */}
      {pd.results && pd.results.length > 0 && (
        <section className="subpage-panel" aria-labelledby="case-results">
          <p className="subpage-kicker">Verified Outcomes</p>
          <h2 id="case-results" className="subpage-section-head">
            Results
          </h2>
          <div className="subpage-results-grid">
            {pd.results.map((r) => (
              <div key={r.metric} className="subpage-result-card">
                <span className="subpage-result-val">{r.value}</span>
                <span className="subpage-result-lbl">{r.metric}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Datasets (only if present) */}
      {pd.datasets && pd.datasets.length > 0 && (
        <section className="subpage-panel" aria-labelledby="case-datasets">
          <p className="subpage-kicker">Evaluation Data</p>
          <h2 id="case-datasets" className="subpage-section-head">
            Datasets
          </h2>
          <ul className="subpage-tag-list">
            {pd.datasets.map((d) => (
              <li key={d} className="subpage-tag">
                {d}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tech Stack */}
      {techTags.length > 0 && (
        <section className="subpage-panel" aria-labelledby="case-tech">
          <p className="subpage-kicker">Implementation</p>
          <h2 id="case-tech" className="subpage-section-head">
            Tech stack
          </h2>
          <ul className="subpage-tag-list">
            {techTags.map((t) => (
              <li key={t} className="subpage-tag">
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Previous / Next Case Study Navigation */}
      <nav className="subpage-pager" aria-label="Case study pagination">
        <Link to={`/projects/${prevSlug}`} className="subpage-panel subpage-pager-card">
          <span className="subpage-mono-tag">
            <ArrowLeft size={13} aria-hidden="true" /> Previous case study
          </span>
          <strong>{prevProject.title}</strong>
        </Link>

        <Link
          to={`/projects/${nextSlug}`}
          className="subpage-panel subpage-pager-card subpage-pager-card--next"
        >
          <span className="subpage-mono-tag">
            Next case study <ArrowRight size={13} aria-hidden="true" />
          </span>
          <strong>{nextProject.title}</strong>
        </Link>
      </nav>
    </PageLayout>
  );
}
