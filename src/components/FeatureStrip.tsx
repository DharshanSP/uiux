import { Award, Briefcase, Building2, TrendingUp } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: Building2, title: "Connect with Top Companies" },
  { icon: Briefcase, title: "Offer Internship Programs" },
  { icon: TrendingUp, title: "Track Student Progress" },
  { icon: Award, title: "Build Skill-Ready Workforce" },
];

export function FeatureStrip() {
  return (
    <section className="feature-grid" aria-label="College partnership highlights">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal key={feature.title} delay={index * 90} className="feature-cell">
            <article className="feature-card glass">
              <span className="feature-icon">
                <Icon size={22} strokeWidth={2} />
              </span>
              <h3 className="feature-title">{feature.title}</h3>
            </article>
          </Reveal>
        );
      })}
    </section>
  );
}
