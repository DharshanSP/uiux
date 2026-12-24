import { BarChart3, ClipboardCheck, GraduationCap, Headphones } from "lucide-react";
import { Reveal } from "./Reveal";

const reasons = [
  {
    icon: ClipboardCheck,
    title: "Easy Management",
    text: "Post and manage internships with ease.",
  },
  {
    icon: GraduationCap,
    title: "Access to Talent",
    text: "Find the best students from top colleges.",
  },
  {
    icon: BarChart3,
    title: "Track Performance",
    text: "Monitor applications and outcomes.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    text: "Get expert assistance whenever you need.",
  },
];

export function WhyChoose() {
  return (
    <section id="why-choose" className="section why-section">
      <div className="site-container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Why Internsland</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">Why Choose Internsland?</h2>
          </Reveal>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 90} className="why-cell">
                <article className="why-card glass">
                  <span className="why-icon">
                    <Icon size={26} strokeWidth={1.9} />
                  </span>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
