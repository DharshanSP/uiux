import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/Reveal";

const highlights = [
  { code: "01", title: "Career-focused roles", text: "Discover internships aligned with your exact career goals." },
  { code: "02", title: "Trusted openings", text: "Every listing is verified directly with hiring teams." },
  { code: "03", title: "Grow your skills", text: "Gain practical experience on real production projects." },
  { code: "04", title: "Build your network", text: "Connect directly with founders, mentors, and recruiters." },
];

const studentRoles = [
  {
    type: "INTERNSHIP",
    title: "Frontend Developer Intern",
    company: "Tech Solutions",
    mode: "Remote · 3 Months",
    cta: "Apply",
  },
  {
    type: "INTERNSHIP",
    title: "Digital Marketing Intern",
    company: "Growth Labs",
    mode: "Hybrid · 2 Months",
    cta: "Apply",
  },
  {
    type: "INTERNSHIP",
    title: "UI/UX Design Intern",
    company: "Creative Studio",
    mode: "Remote · 3 Months",
    cta: "Apply",
  },
];

const topCompanies = [
  { index: "01", name: "InnovateTech", sector: "Technology & Software", rating: "4.8", roles: "12 Opportunities" },
  { index: "02", name: "GrowthLabs", sector: "Marketing & Growth", rating: "4.7", roles: "8 Opportunities" },
  { index: "03", name: "DesignWorks", sector: "Creative & Design", rating: "4.9", roles: "6 Opportunities" },
];

const reasons = [
  { code: "LEARN", title: "Learn by doing", text: "Apply classroom knowledge to live industry sprints." },
  { code: "START", title: "Launch your career", text: "Build momentum toward your first full-time offer." },
  { code: "REACH", title: "Connect with industry", text: "Meet verified professionals and build lasting ties." },
  { code: "PROOF", title: "Showcase your talent", text: "Strengthen your resume and portfolio with real output." },
];

const experiences = [
  {
    name: "Aarav Sharma",
    role: "Computer Science Student",
    quote:
      "Internsland helped me discover an internship that matched my skills and interests. The application process was simple, and I worked on real projects.",
  },
  {
    name: "Priya Patel",
    role: "Design Student",
    quote:
      "Through Internsland I found an opportunity that improved my confidence, design craft, and professional portfolio before graduation.",
  },
  {
    name: "Sneha Kulkarni",
    role: "Electronics Student",
    quote:
      "Internsland gave me a great starting point for my career. I improved my communication skills and gained real practical knowledge.",
  },
  {
    name: "Rahul Verma",
    role: "Mechanical Engineering Student",
    quote:
      "The platform made finding internships much easier—I could compare companies, understand requirements, and apply with clarity.",
  },
];

export function StudentsPage() {
  return (
    <>
      <section className="min-hero min-hero--sub">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>FOR STUDENTS</span>
          <span>INVITE · FREE</span>
        </div>
        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>INTERNSHIPS</span>
          <span>LIVE TRACKER</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">01 / STUDENTS &amp; FRESHERS</span>
            <span className="min-mono-label">FREE WITH COLLEGE INVITE CODE</span>
          </div>

          <div className="min-hero-bottom">
            <h1 className="min-display min-display--sub">
              <span className="min-display-italic">Launch</span>{" "}
              <span className="min-display-bold">your career.</span>
            </h1>

            <div className="min-hero-meta">
              <p className="min-hero-copy">
                Discover verified internships, develop real skills, and connect
                directly with hiring teams across India.
              </p>
              <div className="min-hero-ctas">
                <a className="btn btn-dark" href="#student-roles">
                  Explore Opportunities
                  <ArrowRight size={15} />
                </a>
                <a className="min-text-link" href="/signin">
                  Create Profile
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-steps-row">
            {highlights.map((item) => (
              <div key={item.code} className="min-step">
                <span className="min-step-idx">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="student-roles" className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head min-sec-head--split">
            <div>
              <span className="min-mono-label">02 / CURATED OPENINGS</span>
              <h2>
                Explore <em>internship</em> roles.
              </h2>
            </div>
            <a className="min-text-link" href="/signin">
              View all roles
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="min-role-list">
            {studentRoles.map((role) => (
              <a key={role.title} className="min-role-row" href="/signin">
                <span className="min-role-type">{role.type}</span>
                <div className="min-role-main">
                  <strong>{role.title}</strong>
                  <span>{role.company}</span>
                </div>
                <span className="min-role-mode">{role.mode}</span>
                <span className="min-role-pay">{role.cta}</span>
                <ArrowUpRight size={18} className="min-role-arrow" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head min-sec-head--split">
            <div>
              <span className="min-mono-label">03 / EMPLOYERS</span>
              <h2>
                Discover <em>top</em> companies.
              </h2>
            </div>
            <a className="min-text-link" href="/companies">
              Explore Companies
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="min-hairline-grid">
            {topCompanies.map((company, idx) => (
              <Reveal key={company.name} delay={idx * 60}>
                <a className="min-eco-cell" href="/signin">
                  <div className="min-eco-meta">
                    <span className="min-mono-label">{company.index}</span>
                    <span className="min-mono-label">★ {company.rating}</span>
                  </div>
                  <h3>{company.name}</h3>
                  <p>{company.sector}</p>
                  <span className="min-arrow-link">
                    <span>{company.roles}</span>
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">04 / WHY INTERNSLAND</span>
            <h2>
              Your bridge to <em>professional</em> success.
            </h2>
          </div>

          <div className="min-steps-row">
            {reasons.map((item) => (
              <div key={item.code} className="min-step">
                <span className="min-mono-label">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">05 / STUDENT VOICES</span>
            <h2>
              First-hand <em>experiences.</em>
            </h2>
          </div>

          <div className="min-quotes-grid min-quotes-grid--2">
            {experiences.map((item) => (
              <blockquote key={item.name} className="min-quote min-quote--cell">
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span className="min-mono-label">{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="min-closing">
        <div className="site-container min-closing-inner">
          <span className="min-mono-label">STUDENT PORTAL</span>
          <h2 className="min-closing-title">
            Begin <em>your</em> journey.
          </h2>
          <div className="min-hero-ctas">
            <a className="btn btn-dark btn-lg" href="/signin">
              Get Started
              <ArrowRight size={16} />
            </a>
            <a className="min-text-link" href="/student/login">
              Student Login
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
