import { ExternalLink, Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";
import PageLayout from "../components/pages/PageLayout";
import ContactForm from "../components/ContactForm";
import { LinkedinIcon } from "../components/SocialIcons";
import { PAGE_COPY, RESUME_IDENTITY } from "../data/pageContent";

export default function InquiryPage() {
  const { label, title, intro } = PAGE_COPY.inquiry;

  const channels = [
    {
      label: "Email",
      value: RESUME_IDENTITY.email,
      href: `mailto:${RESUME_IDENTITY.email}`,
      Icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      value: RESUME_IDENTITY.linkedinLabel,
      href: RESUME_IDENTITY.linkedin,
      Icon: LinkedinIcon,
      external: true,
    },
    {
      label: "GitHub",
      value: RESUME_IDENTITY.githubLabel,
      href: RESUME_IDENTITY.github,
      Icon: SiGithub,
      external: true,
    },
  ];

  return (
    <PageLayout label={label} title={title} intro={intro}>
      <div className="subpage-inquiry-grid">
        <section className="subpage-panel" aria-label="Direct contact channels">
          <p className="subpage-kicker">Direct Channels</p>
          <h2 className="subpage-section-head">Reach out directly</h2>

          <div className="subpage-channel-list">
            {channels.map(({ label: itemLabel, value, href, Icon, external }) => (
              <a
                key={itemLabel}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="subpage-channel-item"
              >
                <div className="subpage-channel-left">
                  <span className="subpage-channel-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <div className="subpage-channel-meta">
                    <span className="subpage-channel-label">{itemLabel}</span>
                    <span className="subpage-channel-val">{value}</span>
                  </div>
                </div>
                {external && <ExternalLink size={15} aria-hidden="true" />}
              </a>
            ))}

            <div className="subpage-channel-item">
              <div className="subpage-channel-left">
                <span className="subpage-channel-icon" aria-hidden="true">
                  <MapPin size={17} />
                </span>
                <div className="subpage-channel-meta">
                  <span className="subpage-channel-label">Location</span>
                  <span className="subpage-channel-val">{RESUME_IDENTITY.location}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="subpage-status-note">
            {RESUME_IDENTITY.summary}
          </p>
        </section>

        <section aria-label="Message form">
          <ContactForm embedded />
        </section>
      </div>
    </PageLayout>
  );
}
