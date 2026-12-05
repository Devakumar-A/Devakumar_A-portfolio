import { Link } from "react-router-dom";
import PageLayout from "../components/pages/PageLayout";
import { JOURNEY_FACTS, PAGE_COPY, RESUME_IDENTITY } from "../data/pageContent";

export default function JourneyPage() {
  const { label, title, intro, cta } = PAGE_COPY.journey;

  return (
    <PageLayout label={label} title={title} intro={intro} cta={cta}>
      {/* 1. Summary */}
      <section className="subpage-panel" aria-labelledby="jrn-summary">
        <p className="subpage-kicker">Profile Summary</p>
        <h2 id="jrn-summary" className="subpage-section-head">
          Overview
        </h2>
        <p className="subpage-prose">{RESUME_IDENTITY.summary}</p>
      </section>

      {/* 2. Internships */}
      <section aria-labelledby="jrn-internships">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Industry Experience</p>
            <h2 id="jrn-internships" className="subpage-section-head">
              Internships
            </h2>
          </div>
        </div>

        <div className="subpage-jrn-list">
          {JOURNEY_FACTS.internships.map((item) => (
            <article key={item.company + item.duration} className="subpage-panel subpage-jrn-item">
              <div className="subpage-jrn-top">
                <div>
                  <h3 className="subpage-jrn-role">{item.role}</h3>
                  <p className="subpage-jrn-org">
                    {item.company} · {item.location}
                  </p>
                </div>
                <div className="subpage-jrn-meta">
                  <span className="subpage-badge subpage-badge--subtle">{item.duration}</span>
                </div>
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <ul className="subpage-bullets">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 3. JPMorgan Virtual Job Simulation (Explicitly labeled virtual simulation, not employment) */}
      <section aria-labelledby="jrn-simulation">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Practical Simulation</p>
            <h2 id="jrn-simulation" className="subpage-section-head">
              Virtual job simulation
            </h2>
          </div>
        </div>

        <article className="subpage-panel subpage-jrn-item">
          <div className="subpage-jrn-top">
            <div>
              <h3 className="subpage-jrn-role">{JOURNEY_FACTS.simulation.role}</h3>
              <p className="subpage-jrn-org">{JOURNEY_FACTS.simulation.organization}</p>
            </div>
            <div className="subpage-jrn-meta">
              <span className="subpage-badge">{JOURNEY_FACTS.simulation.label}</span>
              <span className="subpage-badge subpage-badge--subtle">
                {JOURNEY_FACTS.simulation.duration}
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* 4. Leadership */}
      <section aria-labelledby="jrn-leadership">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Campus Leadership</p>
            <h2 id="jrn-leadership" className="subpage-section-head">
              Leadership
            </h2>
          </div>
        </div>

        <article className="subpage-panel subpage-jrn-item">
          <div className="subpage-jrn-top">
            <div>
              <h3 className="subpage-jrn-role">{JOURNEY_FACTS.leadership.role}</h3>
              <p className="subpage-jrn-org">{JOURNEY_FACTS.leadership.organization}</p>
            </div>
            <Link to="/projects/mathoria-portal" className="subpage-btn">
              <span>View Mathoria Portal case study</span>
            </Link>
          </div>

          <ul className="subpage-bullets">
            {JOURNEY_FACTS.leadership.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </article>
      </section>

      {/* 5. Education */}
      <section aria-labelledby="jrn-education">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Academic Record</p>
            <h2 id="jrn-education" className="subpage-section-head">
              Education
            </h2>
          </div>
        </div>

        <div className="subpage-edu-grid">
          {JOURNEY_FACTS.education.map((edu) => (
            <article key={edu.degree} className="subpage-panel subpage-edu-card">
              <div>
                <span className="subpage-mono-tag">{edu.duration}</span>
                <h3 className="subpage-jrn-role" style={{ marginTop: "8px" }}>
                  {edu.degree}
                </h3>
                <p className="subpage-jrn-org">{edu.institution}</p>
              </div>
              <div className="subpage-edu-score">{edu.score}</div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Skills as Grouped Tags (No Percentage Bars) */}
      <section aria-labelledby="jrn-skills">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Technical &amp; Core Competencies</p>
            <h2 id="jrn-skills" className="subpage-section-head">
              Skills
            </h2>
          </div>
        </div>

        <div className="subpage-skills-grid">
          {JOURNEY_FACTS.skills.map((group) => (
            <div key={group.group} className="subpage-panel subpage-skill-group">
              <h3 className="subpage-skill-title">{group.group}</h3>
              <ul className="subpage-tag-list" aria-label={group.group}>
                {group.items.map((item) => (
                  <li key={item} className="subpage-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Certifications (Deep Learning & Python for Data Science first, then compact list) */}
      <section aria-labelledby="jrn-certs">
        <div className="subpage-section-header">
          <div>
            <p className="subpage-kicker">Verified Learning</p>
            <h2 id="jrn-certs" className="subpage-section-head">
              Certifications
            </h2>
          </div>
        </div>

        <div className="subpage-cert-featured-grid">
          {JOURNEY_FACTS.certificationsFeatured.map((cert) => (
            <article key={cert.title} className="subpage-panel subpage-cert-featured">
              <span className="subpage-mono-tag">{cert.issuer}</span>
              <h3>{cert.title}</h3>
              <p className="subpage-prose">{cert.detail}</p>
            </article>
          ))}
        </div>

        <div className="subpage-panel">
          <ul className="subpage-cert-compact-list" aria-label="Additional certifications">
            {JOURNEY_FACTS.certificationsList.map((cert) => (
              <li key={cert.title} className="subpage-cert-row">
                <span className="subpage-cert-name">{cert.title}</span>
                <span className="subpage-cert-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Hackathons and Achievements */}
      <section className="subpage-two-col" aria-label="Hackathons and achievements">
        <div className="subpage-panel">
          <p className="subpage-kicker">Competitions</p>
          <h2 className="subpage-section-head">Hackathons and conferences</h2>
          <ul className="subpage-bullets">
            {JOURNEY_FACTS.hackathons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="subpage-panel">
          <p className="subpage-kicker">Extracurricular</p>
          <h2 className="subpage-section-head">Other achievements</h2>
          <ul className="subpage-bullets">
            {JOURNEY_FACTS.otherAchievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
