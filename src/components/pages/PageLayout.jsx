import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Footer from "../Footer";
import "../../pages/Subpages.css";

export function PageLayout({ label, title, intro, cta, children }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="subpage">
      <div className="subpage-shell">
        <motion.header
          className="subpage-hero"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {label && (
            <p className="subpage-label">
              <span className="subpage-label-dot" aria-hidden="true" />
              <span>{label}</span>
            </p>
          )}
          <h1 className="subpage-title">{title}</h1>
          {intro && <p className="subpage-intro">{intro}</p>}
        </motion.header>

        <div className="subpage-body">{children}</div>

        {cta && (
          <section className="subpage-cta" aria-label="Next step">
            <div className="subpage-cta-inner">
              {cta.heading && <p className="subpage-cta-heading">{cta.heading}</p>}
              {cta.to ? (
                <Link to={cta.to} className="subpage-btn subpage-btn--primary">
                  <span>{cta.text}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={cta.href}
                  download={cta.download || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="subpage-btn subpage-btn--primary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>{cta.text}</span>
                </a>
              )}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default PageLayout;
