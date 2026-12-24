import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const benefits = [
  "Support Student Growth",
  "Strengthen Industry Connections",
  "Create a Skilled Workforce",
];

export function GrowTogether() {
  return (
    <section
      id="grow-together"
      className="section section--tight"
      aria-labelledby="grow-title"
    >
      <div className="site-container">
        <Reveal variant="scale">
          <div className="panel panel-grow glass glass-ice">
            <Reveal variant="left" className="panel-visual">
              <div className="art-frame art-frame--wide">
                <img
                  src="/images/college/grow-together.png"
                  alt="Students and mentors collaborating with placement analytics"
                  width={2000}
                  height={2000}
                />
              </div>
            </Reveal>

            <Reveal variant="right" delay={120} className="panel-copy">
              <span className="eyebrow">Grow Together</span>
              <h2 id="grow-title" className="panel-title">
                Grow Together with Internsland
              </h2>
              <p className="panel-text">
                Let&rsquo;s build a stronger industry-academia bridge.
              </p>
              <ul className="checklist checklist--compact">
                {benefits.map((benefit) => (
                  <li key={benefit} className="check-item">
                    <span className="check-icon">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-primary" href="/login">
                Partner with Us
                <ArrowRight size={16} />
              </a>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
