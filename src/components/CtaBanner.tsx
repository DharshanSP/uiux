import { ArrowRight, Handshake } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="section section--cta" aria-labelledby="cta-title">
      <div className="site-container">
        <Reveal>
          <div className="cta-banner">
            <div className="cta-left">
              <span className="cta-icon">
                <Handshake size={26} />
              </span>
              <div>
                <h2 id="cta-title">Ready to Empower Your Students?</h2>
                <p>
                  Join hands with <strong>Internsland</strong> and open new
                  career opportunities
                </p>
              </div>
            </div>

            <a className="btn btn-glass" href="/login">
              Get Started
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
