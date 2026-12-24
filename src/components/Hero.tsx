import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "./Reveal";

const highlights = [
  "Verified Students",
  "Industry Connections",
  "Dedicated Support",
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-aurora" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="orb orb--3" />
        <span className="hero-grid" />
      </div>

      <div className="site-container hero-inner">
        <div className="hero-copy">
          <Reveal>
            <span className="hero-badge">
              <GraduationCap size={16} />
              College partnership platform
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="hero-title">
              Empower Your Students with{" "}
              <span className="hero-highlight">Better Opportunities</span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="hero-sub">
              Partner with us to provide internships, enhance skills and build
              brighter futures.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="hero-actions">
              <a className="btn btn-white btn-lg" href="/login">
                Register Your College
                <ArrowRight size={17} />
              </a>
              <a className="btn btn-outline-light btn-lg" href="#why-choose">
                Explore Features
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <ul className="hero-points">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={180} className="hero-visual-wrap">
          <div className="hero-visual">
            <div className="hero-visual-glow" aria-hidden="true" />

            <div className="hero-frame">
              <img
                className="hero-art"
                src="/images/college/Hero.png"
                alt="College partnership platform digital classroom illustration"
                width={1968}
                height={1891}
              />
            </div>

            <div className="float-chip float-chip--top">
              <span className="float-chip-icon">
                <Briefcase size={17} />
              </span>
              <span className="float-chip-text">
                <strong>Internship Programs</strong>
                <span>Real-world experience</span>
              </span>
            </div>

            <div className="float-chip float-chip--bottom">
              <span className="float-chip-icon">
                <TrendingUp size={17} />
              </span>
              <span className="float-chip-text">
                <strong>Track Progress</strong>
                <span>Applications &amp; outcomes</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
