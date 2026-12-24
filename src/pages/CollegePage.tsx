import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const pillars = [
  { code: "01", title: "Easy Management", text: "Post and manage internships, onboard student cohorts, and oversee every drive with zero spreadsheet chaos." },
  { code: "02", title: "Access to Talent", text: "Discover verified students across departments and match them with skill-aligned roles." },
  { code: "03", title: "Track Performance", text: "Monitor applications, shortlists, and placement outcomes in real time." },
  { code: "04", title: "Dedicated Support", text: "Direct T&P coordinator assistance from onboarding through multi-company placement drives." },
];

const modules = [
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
  },
];

const bridgeItems = [
  { num: "01", title: "Support Student Growth", text: "Equip every cohort with verified openings and structured career visibility." },
  { num: "02", title: "Strengthen Industry Connections", text: "Build recurring relationships with trusted startups and fast-growing teams." },
  { num: "03", title: "Create a Skilled Workforce", text: "Align campus learning with active market skills for stronger interview outcomes." },
];

export function CollegePage() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const current = modules.find((m) => m.id === activeId) ?? modules[0];

  return (
    <>
      <section className="min-hero min-hero--sub">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>FOR COLLEGES</span>
          <span>₹9,999 / YEAR</span>
        </div>
        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>500+ CAMPUSES</span>
          <span>BULK EXCEL</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">01 / COLLEGE PARTNERSHIP PLATFORM</span>
            <span className="min-mono-label">INCLUDES FREE STUDENT INVITE CODES</span>
          </div>

          <div className="min-hero-bottom">
            <h1 className="min-display min-display--sub">
              <span className="min-display-italic">Verified</span>{" "}
              <span className="min-display-bold">careers.</span>
            </h1>

            <div className="min-hero-meta">
              <p className="min-hero-copy">
                One calm workspace for placement cells to onboard students, run
                curated internships, and connect directly with trusted hiring
                teams.
              </p>
              <div className="min-hero-ctas">
                <a className="btn btn-dark" href="/college/login">
                  Register Your College
                  <ArrowRight size={15} />
                </a>
                <a className="min-text-link" href="#college-solutions">
                  Explore Modules
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-stats-band">
        <div className="site-container min-stats-row">
          <div className="min-stat">
            <span className="min-stat-val">500K+</span>
            <span className="min-stat-key">VERIFIED STUDENTS</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">500+</span>
            <span className="min-stat-key">PARTNER COLLEGES</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">250+</span>
            <span className="min-stat-key">HIRING COMPANIES</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">3-in-1</span>
            <span className="min-stat-key">CONNECTED ECOSYSTEM</span>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">02 / WHY INTERNSLAND</span>
            <h2>
              Replace spreadsheets with <em>clarity.</em>
            </h2>
          </div>

          <div className="min-steps-row">
            {pillars.map((item) => (
              <div key={item.code} className="min-step">
                <span className="min-step-idx">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="college-solutions" className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">03 / SOLUTIONS</span>
            <h2>
              Internship modules for <em>colleges.</em>
            </h2>
          </div>

          <div className="min-tab-list" role="tablist" aria-label="College solutions">
            {modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={mod.id === activeId}
                className={`min-filter-btn${mod.id === activeId ? " is-active" : ""}`}
                onClick={() => setActiveId(mod.id)}
              >
                {mod.index} · {mod.label}
              </button>
            ))}
          </div>

          <div key={current.id} className="min-split-panel min-fade">
            <div>
              <span className="min-mono-label">
                MODULE {current.index} · {current.label}
              </span>
              <h3 className="min-split-title">{current.title}</h3>
              <p className="min-hero-copy">{current.description}</p>
              <a className="btn btn-dark" href="#grow-together">
                Learn More
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="min-check-rows">
              {current.bullets.map((bullet, idx) => (
                <div key={bullet} className="min-check-row">
                  <span className="min-mono-label">0{idx + 1}</span>
                  <strong>{bullet}</strong>
                  <Check size={16} className="min-teal-icon" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="grow-together" className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">04 / GROW TOGETHER</span>
            <h2>
              A stronger <em>industry-academia</em> bridge.
            </h2>
          </div>

          <div className="min-hairline-grid">
            {bridgeItems.map((item) => (
              <div key={item.num} className="min-eco-cell">
                <span className="min-step-idx">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-closing">
        <div className="site-container min-closing-inner">
          <span className="min-mono-label">CAMPUS PARTNERSHIP</span>
          <h2 className="min-closing-title">
            Empower <em>your</em> students.
          </h2>
          <div className="min-hero-ctas">
            <a className="btn btn-dark btn-lg" href="/college/login">
              Get Started
              <ArrowRight size={16} />
            </a>
            <a className="min-text-link" href="/about#contact-us">
              Contact Our Team
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
