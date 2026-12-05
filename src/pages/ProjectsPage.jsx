import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Search, X } from "lucide-react";
import PageLayout from "../components/pages/PageLayout";
import { projects } from "../data/projects";
import { projectsList } from "../data/portfolioData";
import {
  CASE_STUDY_MAP,
  CORE_PROJECT_SLUGS,
  FEATURED_PROJECT_SLUGS,
  PAGE_COPY,
} from "../data/pageContent";

function buildCaseCardData(slug) {
  const meta = CASE_STUDY_MAP[slug];
  const dk = projects.find((p) => p.id === meta.dkId);
  const pd = projectsList.find((p) => p.id === meta.portfolioId);
  return {
    slug,
    model: dk?.model,
    category: meta.category || dk?.category,
    title: meta.title,
    subtitle: meta.subtitle,
    overview: pd?.overview || dk?.description,
    metric: meta.summaryMetric,
    tech: meta.tech,
    github: meta.github,
    paperUrl: meta.paperUrl,
    liveDemo:
      pd?.liveDemo && pd.liveDemo !== "https://github.com/Devakumar-A"
        ? pd.liveDemo
        : undefined,
  };
}

export default function ProjectsPage() {
  const { label, title, intro, cta } = PAGE_COPY.projects;
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredCards = useMemo(
    () => FEATURED_PROJECT_SLUGS.map(buildCaseCardData),
    []
  );
  const coreCards = useMemo(
    () => CORE_PROJECT_SLUGS.map(buildCaseCardData),
    []
  );

  // Remaining 11 projects from projects.js without a full case study
  const archiveProjects = useMemo(() => {
    const caseStudyDkIds = new Set(
      Object.values(CASE_STUDY_MAP).map((m) => m.dkId)
    );
    return projects.filter((p) => !caseStudyDkIds.has(p.id));
  }, []);

  // Category filters built from the actual archive categories
  const archiveCategories = useMemo(() => {
    const cats = new Set();
    archiveProjects.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return ["All", ...Array.from(cats)];
  }, [archiveProjects]);

  const filteredArchive = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archiveProjects.filter((p) => {
      const catMatch =
        activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.subtitle,
        p.description,
        p.category,
        p.model,
        ...(p.tech || []),
        ...(p.specs || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [archiveProjects, activeCategory, query]);

  const renderCaseCard = (item, featured = false) => (
    <article
      key={item.slug}
      className={`subpage-panel subpage-proj-card ${
        featured ? "subpage-proj-card--featured" : ""
      }`}
    >
      <div className="subpage-proj-top">
        <span className="subpage-mono-tag">
          {item.model ? `${item.model} · ` : ""}
          {item.category}
        </span>
      </div>

      <h3 className="subpage-proj-title">
        <Link to={`/projects/${item.slug}`} className="subpage-proj-title-link">
          {item.title}
        </Link>
      </h3>
      <p className="subpage-proj-sub">{item.subtitle}</p>
      {item.overview && <p className="subpage-proj-desc">{item.overview}</p>}

      {item.metric && (
        <div className="subpage-proj-metric">
          <span className="subpage-mono-tag">Outcome</span>
          <span>{item.metric}</span>
        </div>
      )}

      {item.tech && item.tech.length > 0 && (
        <ul className="subpage-tag-list" aria-label={`${item.title} technologies`}>
          {item.tech.slice(0, 6).map((t) => (
            <li key={t} className="subpage-tag">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="subpage-proj-actions">
        <Link
          to={`/projects/${item.slug}`}
          className="subpage-btn subpage-btn--primary"
        >
          <span>View case study</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>

        {item.github && (
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="subpage-btn"
          >
            <span>GitHub</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );

  return (
    <PageLayout label={label} title={title} intro={intro} cta={cta}>
      {/* Section 1: Featured 4 Systems */}
      <section aria-labelledby="proj-featured-heading">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Featured Systems · Case Studies</p>
            <h2 id="proj-featured-heading" className="subpage-section-head">
              Core engineering work
            </h2>
          </div>
        </div>
        <div className="subpage-proj-grid subpage-proj-grid--featured">
          {featuredCards.map((c) => renderCaseCard(c, true))}
        </div>
      </section>

      {/* Section 2: Next 3 Case Studies */}
      <section aria-labelledby="proj-more-heading">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Additional Case Studies</p>
            <h2 id="proj-more-heading" className="subpage-section-head">
              Applied ML, accessibility, and web platforms
            </h2>
          </div>
        </div>
        <div className="subpage-proj-grid subpage-proj-grid--three">
          {coreCards.map((c) => renderCaseCard(c, false))}
        </div>
      </section>

      {/* Section 3: Compact Filterable Archive (Remaining 11) */}
      <section aria-labelledby="proj-archive-heading">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Additional Projects ({archiveProjects.length})</p>
            <h2 id="proj-archive-heading" className="subpage-section-head">
              Engineering archive
            </h2>
          </div>
        </div>

        <div className="subpage-filter-bar">
          <div className="subpage-search-wrap">
            <Search size={16} className="subpage-search-icon" aria-hidden="true" />
            <label htmlFor="archive-search" className="sr-only">
              Search archive projects
            </label>
            <input
              id="archive-search"
              type="search"
              placeholder="Search by project, stack, or keyword…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="subpage-search-input"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="subpage-search-clear"
                aria-label="Clear search"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="subpage-filter-pills"
            role="group"
            aria-label="Filter archive by category"
          >
            {archiveCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`subpage-filter-pill ${
                  activeCategory === cat ? "is-active" : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredArchive.length === 0 ? (
          <div className="subpage-panel subpage-empty">
            <p>No archive projects match “{query}”.</p>
            <button
              type="button"
              className="subpage-btn"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="subpage-archive-list">
            {filteredArchive.map((p) => (
              <article key={p.id} className="subpage-panel subpage-archive-row">
                <div className="subpage-archive-main">
                  <div className="subpage-archive-meta">
                    <span className="subpage-mono-tag">{p.model}</span>
                    <span className="subpage-mono-tag">{p.category}</span>
                  </div>
                  <h3 className="subpage-archive-title">{p.title}</h3>
                  <p className="subpage-archive-desc">{p.description}</p>
                  {p.tech && p.tech.length > 0 && (
                    <ul className="subpage-tag-list" aria-label={`${p.title} stack`}>
                      {p.tech.map((t) => (
                        <li key={t} className="subpage-tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="subpage-archive-side">
                  {p.metric && (
                    <div className="subpage-archive-metric">
                      <strong>{p.metric.value}</strong>
                      <span>{p.metric.label}</span>
                    </div>
                  )}

                  <div className="subpage-archive-links">
                    {p.links && p.links.length > 0 ? (
                      p.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="subpage-btn"
                        >
                          <span>{l.label === "Source" ? "Repository" : l.label}</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      ))
                    ) : p.plate ? (
                      <span className="subpage-plate-pill">{p.plate}</span>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageLayout>
  );
}
