import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const solutions = [
  "List Internship Opportunities",
  "Shortlist Talented Students",
  "Track Application Status",
  "Collaborate with Companies",
  "Access Reports & Insights",
];

export function Solutions() {
  return (
    <section className="section section--tight-top" aria-labelledby="solutions-title">
      <div className="site-container">
        <Reveal variant="scale">
          <div className="panel panel-solutions glass glass-ice">
            <Reveal variant="left" className="panel-copy">
              <span className="eyebrow">For Colleges</span>
              <h2 id="solutions-title" className="panel-title">
                Our Internship Solutions for Colleges
              </h2>
              <p className="panel-text">
                Everything you need to connect with students and industry.
              </p>
              <a className="btn btn-primary" href="#grow-together">
                Learn More
                <ArrowRight size={16} />
              </a>
            </Reveal>

            <Reveal variant="up" delay={120} className="panel-list">
              <ul className="checklist">
                {solutions.map((item) => (
                  <li key={item} className="check-item">
                    <span className="check-icon">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="right" delay={200} className="panel-visual">
              <div className="art-frame">
                <img
                  src="/images/college/our-internship.png"
                  alt="Graduating student with diploma illustration"
                  width={2000}
                  height={2000}
                />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
