import { ArrowRight, Handshake } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="section section--cta" aria-labelledby="cta-title">
      <div className="site-container">
        <Reveal>
          <div className="cta-card">
            <div className="cta-copy">
              <span className="cta-badge">
                <Handshake size={16} />
                Campus Partnership
              </span>
              <h2 id="cta-title">Ready to empower your students?</h2>
              <p>
                Join hands with <strong>Internsland</strong> and unlock verified
                internships, direct recruiter access, and lasting career
                outcomes.
              </p>
            </div>

            <div className="cta-actions">
              <a className="btn btn-dark btn-lg" href="/login">
                Get Started
                <ArrowRight size={16} />
              </a>
              <a className="btn btn-outline btn-lg" href="/about#contact-us">
                Contact Our Team
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
