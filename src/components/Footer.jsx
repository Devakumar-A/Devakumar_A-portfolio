import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";
import {
  SiGithub,
  SiOrcid,
  SiQuora,
  SiWhatsapp,
} from "react-icons/si";
import { LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolioData";
import { RESUME_IDENTITY, RESUME_PDF_URL, SITE_LINKS } from "../data/pageContent";
import "../css/footer.css";

export function Footer({ scrollToSection }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  const professionalNetworks = [
    {
      name: "GitHub",
      url: personalInfo.github,
      Icon: SiGithub,
    },
    {
      name: "LinkedIn",
      url: personalInfo.linkedin,
      Icon: LinkedinIcon,
    },
    {
      name: "ORCID",
      url: personalInfo.orcidUrl,
      Icon: SiOrcid,
    },
    {
      name: "Blog",
      url: personalInfo.blog,
      Icon: Globe,
    },
    {
      name: "Quora",
      url: personalInfo.quora,
      Icon: SiQuora,
    },
    {
      name: "WhatsApp",
      url: personalInfo.whatsapp,
      Icon: SiWhatsapp,
    },
  ];

  const subpageConnectLinks = [
    {
      name: "Email",
      url: `mailto:${RESUME_IDENTITY.email}`,
      Icon: Mail,
      external: false,
    },
    {
      name: "LinkedIn",
      url: RESUME_IDENTITY.linkedin,
      Icon: LinkedinIcon,
      external: true,
    },
    {
      name: "GitHub",
      url: RESUME_IDENTITY.github,
      Icon: SiGithub,
      external: true,
    },
    {
      name: "ORCID",
      url: RESUME_IDENTITY.orcid,
      Icon: SiOrcid,
      external: true,
    },
  ];

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (isHome) {
      if (scrollToSection) scrollToSection(id);
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  if (!isHome) {
    return (
      <footer className="prof-footer prof-footer--subpage" aria-label="Portfolio Footer">
        <div className="prof-container">
          <div className="prof-cards-grid">
            {/* Column 1: Brand & Download Résumé Action */}
            <div className="prof-card">
              <div>
                <h3 className="prof-card-title">{RESUME_IDENTITY.name}</h3>
                <p className="prof-summary-text">{RESUME_IDENTITY.roleLine}</p>
              </div>

              <div className="prof-contact-details">
                <a
                  href={RESUME_PDF_URL}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prof-action-btn prof-action-btn--primary"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download résumé</span>
                </a>
              </div>
            </div>

            {/* Column 2: Pages & Home Section Anchors */}
            <div className="prof-card">
              <div>
                <h3 className="prof-card-title">Pages</h3>
                <nav className="prof-nav-links" aria-label="Footer pages">
                  {SITE_LINKS.map((page) => (
                    <Link
                      key={page.to}
                      to={page.to}
                      className="prof-nav-anchor"
                      aria-current={
                        page.to === "/"
                          ? pathname === "/"
                            ? "page"
                            : undefined
                          : pathname === page.to || pathname.startsWith(`${page.to}/`)
                          ? "page"
                          : undefined
                      }
                    >
                      <span>{page.label}</span>
                    </Link>
                  ))}
                </nav>

                <div className="prof-footer-sub-group">
                  <h4 className="prof-card-subtitle">Home sections</h4>
                  <div className="prof-nav-links">
                    {navLinks
                      .filter((l) => l.id !== "home")
                      .map((link) => (
                        <a
                          key={link.id}
                          href={`#${link.id}`}
                          onClick={(e) => handleSectionLink(e, link.id)}
                          className="prof-nav-anchor"
                        >
                          <span>{link.label}</span>
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Connect (Email, LinkedIn, GitHub, ORCID) */}
            <div className="prof-card">
              <div>
                <h3 className="prof-card-title">Connect</h3>
                <div className="prof-networks-grid">
                  {subpageConnectLinks.map(({ name, url, Icon, external }) => (
                    <a
                      key={name}
                      href={url}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="prof-network-card"
                    >
                      <div className="prof-network-main">
                        <Icon size={15} aria-hidden="true" />
                        <span>{name}</span>
                      </div>
                      {external && <ExternalLink size={12} className="opacity-40" aria-hidden="true" />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="prof-bottom-bar">
            <div className="prof-copyright-wrap">
              <span>© {new Date().getFullYear()} {RESUME_IDENTITY.name}. All rights reserved.</span>
              <span className="prof-dot-sep">•</span>
              <span>{RESUME_IDENTITY.location}</span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="prof-back-to-top"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="prof-footer" aria-label="Professional Portfolio Footer">
      <div className="prof-container">
        {/* ================================================================
            1. THREE-COLUMN PROFESSIONAL CARDS SECTION
            ================================================================ */}
        <div className="prof-cards-grid">
          {/* Column 1: Background & Direct Channels */}
          <div className="prof-card">
            <div>
              <h3 className="prof-card-title">Professional Profile</h3>
              <p className="prof-summary-text">
                Computer Science &amp; Engineering graduate specializing in deep neural architectures,
                brain-computer interfaces, and modern scalable web engineering.
              </p>
            </div>

            <div className="prof-contact-details">
              <a href={`mailto:${personalInfo.email}`} className="prof-contact-item">
                <span className="prof-contact-icon"><Mail size={15} /></span>
                <span>{personalInfo.email}</span>
              </a>
              <a href={`tel:${personalInfo.phone}`} className="prof-contact-item">
                <span className="prof-contact-icon"><Phone size={15} /></span>
                <span>{personalInfo.phone}</span>
              </a>
              <div className="prof-contact-item">
                <span className="prof-contact-icon"><MapPin size={15} /></span>
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Directory + Pages links */}
          <div className="prof-card">
            <div>
              <h3 className="prof-card-title">Directory</h3>
              <div className="prof-nav-links">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (scrollToSection) scrollToSection(link.id);
                    }}
                    className="prof-nav-anchor"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="prof-footer-sub-group">
                <h4 className="prof-card-subtitle">Pages</h4>
                <div className="prof-nav-links">
                  {SITE_LINKS.map((page) => (
                    <Link
                      key={page.to}
                      to={page.to}
                      className="prof-nav-anchor"
                    >
                      <span>{page.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Professional Networks */}
          <div className="prof-card">
            <div>
              <h3 className="prof-card-title">Professional Networks</h3>
              <div className="prof-networks-grid">
                {professionalNetworks.map(({ name, url, Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prof-network-card"
                  >
                    <div className="prof-network-main">
                      <Icon size={15} />
                      <span>{name}</span>
                    </div>
                    <ExternalLink size={12} className="opacity-40" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            2. MONUMENTAL GOLD SIGNATURE (STARLIGHT REFERENCE STYLE)
            ================================================================ */}
        <div className="prof-gold-signature" aria-hidden="true">
          <h2 className="prof-gold-title">DEVAKUMAR A.</h2>
          <div className="prof-gold-subtitle-wrap">
            <span className="prof-gold-sub-line">COMPUTER SCIENCE &amp; ENGINEERING</span>
            <span className="prof-gold-sub-sep">·</span>
            <span className="prof-gold-sub-line">RESEARCH &amp; SOFTWARE</span>
          </div>
        </div>

        {/* ================================================================
            3. SUB-FOOTER BOTTOM UTILITY BAR
            ================================================================ */}
        <div className="prof-bottom-bar">
          <div className="prof-copyright-wrap">
            <span>© {new Date().getFullYear()} Devakumar A. All rights reserved.</span>
            <span className="prof-dot-sep">•</span>
            <span>Puducherry, India</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="prof-back-to-top"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
