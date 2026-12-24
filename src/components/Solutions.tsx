import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const tabs = [
  {
    id: "list",
    index: "01",
    label: "List Opportunities",
    title: "Centralize every internship & hiring drive",
    description:
      "Publish role requirements, eligibility criteria, and timelines in minutes so students never miss verified openings.",
    bullets: [
      "Share curated openings across branches & batches",
      "Standardized role briefs with transparent expectations",
      "Instant visibility for eligible, verified students",
    ],
    image: "/images/college/our-internship.png",
    imageAlt: "Graduating student with diploma illustration",
    mode: "portrait" as const,
  },
  {
    id: "shortlist",
    index: "02",
    label: "Shortlist Talent",
    title: "Surface verified, job-ready candidates faster",
    description:
      "Skip manual PDF sorting. Filter applicants by skills, readiness, and verification status so recruiters review top fits first.",
    bullets: [
      "Structured profiles instead of scattered resumes",
      "Skill-aligned shortlists for faster recruiter review",
      "Seamless bulk onboarding for entire college batches",
    ],
    image: "/images/college/Hero.png",
    imageAlt: "Digital classroom and candidate evaluation illustration",
    mode: "landscape" as const,
  },
  {
    id: "track",
    index: "03",
    label: "Track Status",
    title: "End-to-end application clarity for placement cells",
    description:
      "Follow every student from application submission to interview shortlist and final offer—without chasing email threads.",
    bullets: [
      "Unified status tracking across active drives",
      "Clear view of pending actions and interview stages",
      "Real-time visibility for coordinators and students",
    ],
    image: "/images/college/grow-together.png",
    imageAlt: "Placement progress analytics and mentoring illustration",
    mode: "landscape" as const,
  },
  {
    id: "collaborate",
    index: "04",
    label: "Collaborate",
    title: "Connect directly with verified hiring teams",
    description:
      "Bridge campus placement offices and fast-growing companies inside one shared workflow built for trust and speed.",
    bullets: [
      "Direct communication without middlemen friction",
      "Verified company profiles before sharing with students",
      "Long-term industry relationships for recurring drives",
    ],
    image: "/images/college/our-internship.png",
    imageAlt: "Graduating student prepared for industry collaboration",
    mode: "portrait" as const,
  },
  {
    id: "reports",
    index: "05",
    label: "Reports & Insights",
    title: "Clear placement metrics whenever leadership asks",
    description:
      "Turn raw drive activity into clean summaries covering participation, shortlists, and student outcomes across terms.",
    bullets: [
      "Department-wise participation and drive summaries",
      "Outcome tracking aligned with accreditation reporting",
      "Actionable insight into high-demand skill gaps",
    ],
    image: "/images/college/grow-together.png",
    imageAlt: "Placement analytics reports and insights illustration",
    mode: "landscape" as const,
  },
];

export function Solutions() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <section
      id="solutions"
      className="section solutions-section"
      aria-labelledby="solutions-title"
    >
      <div className="site-container">
        <div className="section-head section-head--center">
          <Reveal>
            <span className="eyebrow">For Colleges</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="solutions-title" className="section-title">
              Our Internship Solutions for Colleges
            </h2>
          </Reveal>
          <Reveal delay={110}>
            <p className="section-lead">
              Everything you need to connect students and industry—explore each
              stage of the placement workflow.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="tab-rail" role="tablist" aria-label="College solutions">
            {tabs.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  className={`tab-btn${selected ? " is-active" : ""}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  <span className="tab-index">{tab.index}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal variant="scale" delay={180}>
          <div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="solution-panel"
          >
            <div className="solution-copy">
              <span className="solution-step">
                Module {current.index} · {current.label}
              </span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>

              <ul className="solution-list">
                {current.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="solution-check">
                      <Check size={14} strokeWidth={2.8} />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <a className="btn btn-dark" href="#grow-together">
                Learn More
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="solution-visual">
              <div
                className={`solution-frame solution-frame--${current.mode}`}
              >
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  width={2000}
                  height={2000}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
