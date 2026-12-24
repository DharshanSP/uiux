import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const benefits = [
  { code: "01", title: "Access Top Talent", text: "Reach verified students from premier institutions across India." },
  { code: "02", title: "Simplify Hiring", text: "Post internships and fresher requirements in minutes." },
  { code: "03", title: "Track Progress", text: "Monitor applications, match scores, and shortlists cleanly." },
  { code: "04", title: "Build Your Brand", text: "Showcase your commitment to campus growth and learning." },
];

const solutions = [
  "Hire Skilled Professionals",
  "Reduce Hiring Time & Cost",
  "Bring Fresh Perspectives",
  "Grow Your Workforce",
];

export function CompaniesPage() {
  return (
    <>
      <section className="min-hero min-hero--sub">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>RECRUITER SUITE</span>
          <span>₹999 / YEAR</span>
        </div>
        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>100-PT MATCH</span>
          <span>DIRECT RESUMES</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">01 / COMPANIES &amp; RECRUITERS</span>
            <span className="min-mono-label">UNLIMITED ACTIVE POSTINGS</span>
          </div>

          <div className="min-hero-bottom">
            <h1 className="min-display min-display--sub">
              <span className="min-display-italic">Hire</span>{" "}
              <span className="min-display-bold">direct.</span>
            </h1>

            <div className="min-hero-meta">
              <p className="min-hero-copy">
                Partner with Internsland to find skilled, verified interns and
                freshers—with upfront resume previews from day one.
              </p>
              <div className="min-hero-ctas">
                <a className="btn btn-dark" href="/signin/company">
                  Post a Requirement
                  <ArrowRight size={15} />
                </a>
                <a className="min-text-link" href="/pricing">
                  View Pricing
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
            <span className="min-stat-val">250+</span>
            <span className="min-stat-key">COMPANIES PARTNERED</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">500K+</span>
            <span className="min-stat-key">TALENTED INTERNS</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">96%</span>
            <span className="min-stat-key">PARTNER SATISFACTION</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">4.8/5</span>
            <span className="min-stat-key">EMPLOYER RATING</span>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">02 / BENEFITS</span>
            <h2>
              A smarter way to <em>hire</em> talent.
            </h2>
          </div>

          <div className="min-steps-row">
            {benefits.map((item) => (
              <div key={item.code} className="min-step">
                <span className="min-step-idx">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-split-panel">
            <div>
              <span className="min-mono-label">03 / HIRING SOLUTIONS</span>
              <h2 className="min-split-title">
                Our internship solutions for <em>companies.</em>
              </h2>
              <p className="min-hero-copy">
                Create verified openings, evaluate skill-matched resumes
                directly, and build your future team faster.
              </p>
              <a className="btn btn-dark" href="/signin/company">
                Post Internship
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="min-check-rows">
              {solutions.map((item, idx) => (
                <div key={item} className="min-check-row">
                  <span className="min-mono-label">0{idx + 1}</span>
                  <strong>{item}</strong>
                  <Check size={16} className="min-teal-icon" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container min-solo-quote">
          <span className="min-mono-label">04 / PARTNER VOICE</span>
          <blockquote>
            “Internsland made it incredibly easy for us to find skilled interns.
            The platform is simple, efficient, and truly company-focused.”
          </blockquote>
          <p className="min-mono-label">
            LAXMAN JADHAV · OWNER / FOUNDER, INDUX TECHNOLOGY
          </p>
        </div>
      </section>

      <section className="min-closing">
        <div className="site-container min-closing-inner">
          <span className="min-mono-label">COMPANY PORTAL</span>
          <h2 className="min-closing-title">
            Find <em>top</em> talent.
          </h2>
          <div className="min-hero-ctas">
            <a className="btn btn-dark btn-lg" href="/signin/company">
              Post an Internship
              <ArrowRight size={16} />
            </a>
            <a className="min-text-link" href="/login">
              Recruiter Login
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
