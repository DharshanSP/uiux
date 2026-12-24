import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { Reveal } from "./Reveal";

const workflowSteps = [
  { label: "Drive Published", state: "Live", tone: "teal" },
  { label: "Students Shortlisted", state: "Verified", tone: "cobalt" },
  { label: "Interviews Scheduled", state: "Synced", tone: "slate" },
];

const skillTags = ["Full Stack", "Data Analytics", "UI/UX", "Python", "Digital Marketing"];

const bars = [38, 56, 48, 72, 66, 88, 78];

export function WhyChoose() {
  return (
    <section id="why-choose" className="section why-section">
      <div className="site-container">
        <div className="section-head section-head--left">
          <Reveal>
            <span className="eyebrow">Why Internsland</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="section-title">
              Built to replace spreadsheets and scattered hiring drives.
            </h2>
          </Reveal>
          <Reveal delay={110}>
            <p className="section-lead">
              Every tool placement officers need—organized inside one crisp,
              high-trust campus ecosystem.
            </p>
          </Reveal>
        </div>

        <div className="bento-grid">
          <Reveal className="bento-span-2">
            <article className="bento-card bento-card--light bento-card--wide">
              <div className="bento-card-copy">
                <span className="bento-icon bento-icon--teal">
                  <ClipboardCheck size={20} strokeWidth={2} />
                </span>
                <h3>Easy Management</h3>
                <p>
                  Post and manage internships, onboard student cohorts, and
                  oversee every drive with zero spreadsheet chaos.
                </p>
              </div>

              <div className="mini-ui" aria-hidden="true">
                {workflowSteps.map((step) => (
                  <div key={step.label} className="mini-ui-row">
                    <span className="mini-ui-label">
                      <CheckCircle2 size={14} />
                      {step.label}
                    </span>
                    <span className={`mini-ui-pill mini-ui-pill--${step.tone}`}>
                      {step.state}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={80} className="bento-span-1">
            <article className="bento-card bento-card--dark">
              <span className="bento-icon bento-icon--glow">
                <BarChart3 size={20} strokeWidth={2} />
              </span>
              <h3>Track Performance</h3>
              <p>
                Monitor applications, shortlists, and placement outcomes in real
                time.
              </p>

              <div className="spark-chart" aria-hidden="true">
                {bars.map((height, idx) => (
                  <span
                    key={idx}
                    className={`spark-bar${idx === 5 ? " is-peak" : ""}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={110} className="bento-span-1">
            <article className="bento-card bento-card--light">
              <span className="bento-icon bento-icon--cobalt">
                <GraduationCap size={20} strokeWidth={2} />
              </span>
              <h3>Access to Talent</h3>
              <p>
                Discover verified students across departments and match them
                with roles aligned to their skills.
              </p>

              <div className="tag-cloud" aria-hidden="true">
                {skillTags.map((tag) => (
                  <span key={tag} className="skill-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={160} className="bento-span-2">
            <article className="bento-card bento-card--tinted bento-card--wide">
              <div className="bento-card-copy">
                <span className="bento-icon bento-icon--ink">
                  <Headphones size={20} strokeWidth={2} />
                </span>
                <h3>Dedicated Support</h3>
                <p>
                  Get expert assistance whenever you need—from initial college
                  onboarding to coordinating multi-company placement drives.
                </p>
              </div>

              <div className="support-card" aria-hidden="true">
                <div className="support-status">
                  <span className="status-dot" />
                  <span>Campus Partner Desk Online</span>
                </div>
                <div className="support-note">
                  <MessageSquare size={15} />
                  <span>Direct coordinator support for T&amp;P cells</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
