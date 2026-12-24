import { Award, Briefcase, Building2, TrendingUp } from "lucide-react";
import { Reveal } from "./Reveal";

const stats = [
  { value: "500K+", label: "Verified Students" },
  { value: "500+", label: "Partner Colleges" },
  { value: "250+", label: "Hiring Companies" },
  { value: "3-in-1", label: "Connected Ecosystem" },
];

const pillars = [
  { icon: Building2, label: "Connect with Top Companies" },
  { icon: Briefcase, label: "Offer Internship Programs" },
  { icon: TrendingUp, label: "Track Student Progress" },
  { icon: Award, label: "Build Skill-Ready Workforce" },
];

export function FeatureStrip() {
  return (
    <section className="proof-section" aria-label="Platform reach and highlights">
      <div className="site-container">
        <Reveal immediate>
          <div className="stats-bar">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal immediate>
          <div className="pillar-strip">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="pillar-item">
                  <span className="pillar-icon">
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  <span>{pillar.label}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
