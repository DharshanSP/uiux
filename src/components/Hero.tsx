import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "./Reveal";

const highlights = [
  "Verified Students",
  "Direct Industry Network",
  "Dedicated Campus Support",
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow hero-glow--a" />
        <span className="hero-glow hero-glow--b" />
        <span className="hero-grid" />
      </div>

      <div className="site-container hero-inner">
        <div className="hero-copy">
          <Reveal immediate>
            <span className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              College Partnership Platform
            </span>
          </Reveal>

          <Reveal immediate>
            <h1 className="hero-title">
              Turn campus talent into{" "}
              <span className="hero-highlight">verified careers.</span>
            </h1>
          </Reveal>

          <Reveal immediate>
            <p className="hero-sub">
              One modern workspace for placement cells to onboard students,
              launch curated internships, and connect directly with trusted
              hiring teams across India.
            </p>
          </Reveal>

          <Reveal immediate>
            <div className="hero-actions">
              <a className="btn btn-dark btn-lg" href="/login">
                Register Your College
                <ArrowRight size={16} />
              </a>
              <a className="btn btn-outline btn-lg" href="#solutions">
                Explore Platform
                <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal immediate>
            <ul className="hero-points">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal immediate variant="scale" className="hero-visual-wrap">
          <div className="hero-stage">
            <div className="hero-window">
              <div className="hero-window-bar" aria-hidden="true">
                <div className="window-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-url">internsland.co.in/college</span>
                <span className="window-pill">
                  <ShieldCheck size={12} />
                  Verified
                </span>
              </div>

              <div className="hero-window-body">
                <img
                  className="hero-art"
                  src="/images/college/Hero.png"
                  alt="College partnership platform digital classroom illustration"
                  width={1968}
                  height={1891}
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="hero-float hero-float--top">
              <span className="hero-float-icon hero-float-icon--teal">
                <Briefcase size={15} />
              </span>
              <div>
                <strong>Internship Drives</strong>
                <span>Curated roles for every batch</span>
              </div>
            </div>

            <div className="hero-float hero-float--bottom">
              <span className="hero-float-icon hero-float-icon--cobalt">
                <TrendingUp size={15} />
              </span>
              <div>
                <strong>Live Placement Tracking</strong>
                <span>Applications &amp; outcomes in sync</span>
              </div>
            </div>

            <div className="hero-float-mini" aria-hidden="true">
              <Sparkles size={13} />
              <span>Skill-Ready Cohorts</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
