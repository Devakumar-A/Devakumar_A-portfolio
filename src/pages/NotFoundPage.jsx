import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageLayout from "../components/pages/PageLayout";
import { SITE_LINKS } from "../data/pageContent";

export default function NotFoundPage() {
  return (
    <PageLayout
      label="404"
      title="Page not found"
      intro="The page you are looking for does not exist or may have been moved."
    >
      <div className="subpage-panel">
        <p className="subpage-kicker">Navigation</p>
        <h2 className="subpage-section-head">Where would you like to go?</h2>
        <div className="subpage-notfound-actions">
          <Link to="/" className="subpage-btn subpage-btn--primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          {SITE_LINKS.filter((l) => l.to !== "/").map((l) => (
            <Link key={l.to} to={l.to} className="subpage-btn">
              <span>{l.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
