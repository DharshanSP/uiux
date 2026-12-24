import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    num: "01",
    title: "Support Student Growth",
    text: "Equip every cohort with verified openings, real-world projects, and structured career visibility.",
  },
  {
    num: "02",
    title: "Strengthen Industry Connections",
    text: "Build recurring campus relationships with trusted startups and fast-growing hiring teams.",
  },
  {
    num: "03",
    title: "Create a Skilled Workforce",
    text: "Align campus learning with active market skills so graduates enter interviews ready to contribute.",
  },
];

export function GrowTogether() {
  return (
    <section
      id="grow-together"
      className="section bridge-wrap"
      aria-labelledby="grow-title"
    >
      <div className="site-container">
        <Reveal variant="scale">
          <div className="bridge-panel">
            <div className="bridge-bg" aria-hidden="true">
              <span className="bridge-orb bridge-orb--1" />
              <span className="bridge-orb bridge-orb--2" />
              <span className="bridge-grid" />
            </div>

            <div className="bridge-copy">
              <span className="eyebrow">Grow Together</span>
              <h2 id="grow-title" className="bridge-title">
                A stronger bridge between academia and industry.
              </h2>
              <p className="bridge-sub">
                Partner with Internsland to turn annual placement pressure into
                a repeatable, transparent growth engine for your institution.
              </p>

              <div className="bridge-steps">
                {steps.map((step) => (
                  <div key={step.num} className="bridge-step">
                    <span className="bridge-num">
                      <Check size={14} strokeWidth={2.8} />
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a className="btn btn-dark btn-lg" href="/login">
                Partner with Us
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="bridge-visual">
              <div className="bridge-frame">
                <img
                  src="/images/college/grow-together.png"
                  alt="Students and mentors collaborating with placement analytics"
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
