import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import {
  opportunities,
  pricingPlans,
  studentReviews,
  type OpportunityType,
} from "../data/siteData";

const heroModes = [
  {
    id: "ecosystem",
    label: "All",
    eyebrow: "THREE-SIDED HIRING ECOSYSTEM · IN",
    badge: "Built for Indian Campuses & Fast-Growing Teams",
    italic: "Where verified",
    bold: "students, companies & colleges connect.",
    tagline:
      "Discover opportunities, find the right talent, and simplify campus placements with one powerful platform.",
    primary: { label: "Explore Opportunities", href: "/student" },
    secondary: { label: "Hire Talent", href: "/companies" },
    stats: [
      { value: "500K+", label: "Verified students" },
      { value: "500+", label: "Partner colleges" },
      { value: "250+", label: "Hiring companies" },
    ],
    image: "/images/college/Hero.png",
    imageAlt: "Students, colleges, and hiring teams connected on Internsland",
  },
  {
    id: "students",
    label: "Students",
    eyebrow: "CAREER DISCOVERY · FREE WITH INVITE CODE",
    badge: "For Students & Freshers",
    italic: "Launch your",
    bold: "career with verified internships.",
    tagline:
      "Create a verified student profile, explore curated roles from real startups and product companies, and track every application.",
    primary: { label: "Find Internships", href: "/student" },
    secondary: { label: "Student Login", href: "/student/login" },
    stats: [
      { value: "100%", label: "Verified listings" },
      { value: "Real-Time", label: "App tracking" },
      { value: "Free", label: "With college code" },
    ],
    image: "/images/college/our-internship.png",
    imageAlt: "Graduating student holding diploma",
  },
  {
    id: "companies",
    label: "Companies",
    eyebrow: "RECRUITER SUITE · ₹999 / YEAR",
    badge: "For Companies & Recruiters",
    italic: "Hire verified",
    bold: "talent & preview resumes instantly.",
    tagline:
      "Post requirements in minutes, get matched with pre-verified campus talent, and preview resumes before unlocking contacts.",
    primary: { label: "Start Hiring", href: "/companies" },
    secondary: { label: "For Companies", href: "/companies" },
    stats: [
      { value: "Direct", label: "Resume previews" },
      { value: "Verified", label: "Campus talent" },
      { value: "Fast", label: "Shortlisting flow" },
    ],
    image: "/images/college/grow-together.png",
    imageAlt: "Hiring analytics and candidate matching dashboard",
  },
  {
    id: "colleges",
    label: "Colleges",
    eyebrow: "CAMPUS PLACEMENTS · 500+ INSTITUTIONS",
    badge: "For Colleges & Placement Cells",
    italic: "Empower your",
    bold: "campus with smarter placements.",
    tagline:
      "Onboard students in bulk via Excel, connect your placement cell with verified recruiters, and monitor placement outcomes effortlessly.",
    primary: { label: "Register College", href: "/college" },
    secondary: { label: "For Colleges", href: "/college" },
    stats: [
      { value: "Bulk", label: "Student onboarding" },
      { value: "Live", label: "Placement analytics" },
      { value: "500+", label: "Partner campuses" },
    ],
    image: "/images/college/Hero.png",
    imageAlt: "Digital campus placement workspace",
  },
];

const ecosystemRows = [
  {
    index: "01",
    tag: "DISCOVERY",
    title: "Students & Freshers",
    desc: "Verified internships, fresher roles, and live application tracking—free with a partner college invite code.",
    href: "/student",
    cta: "Explore Student Hub",
  },
  {
    index: "02",
    tag: "PLACEMENTS",
    title: "Colleges & T&P Cells",
    desc: "Bulk Excel onboarding, direct recruiter access, and transparent placement analytics in one minimal dashboard.",
    href: "/college",
    cta: "Explore College Suite",
  },
  {
    index: "03",
    tag: "HIRING",
    title: "Companies & Recruiters",
    desc: "Unlimited postings, 100-point candidate matching, and direct resume previews before unlocking contacts.",
    href: "/companies",
    cta: "Explore Recruiter Suite",
  },
];

const steps = [
  { num: "01", title: "Select your role", text: "Student, College, or Company workspace." },
  { num: "02", title: "Verify profile", text: "Quick onboarding with authentic credentials." },
  { num: "03", title: "Match & preview", text: "Direct resumes and verified listings upfront." },
  { num: "04", title: "Grow together", text: "Track every application to offer in real time." },
];

const safeguards = [
  { code: "AUTH", title: "100% Verified Profiles", text: "College and company verification removes noise and fake openings." },
  { code: "OPEN", title: "Direct Resume Previews", text: "Read matched resumes upfront—no paywall just to inspect talent." },
  { code: "DPDP", title: "Privacy First", text: "Phone numbers and emails remain protected until contact unlock." },
  { code: "IND", title: "Built for India", text: "Fast UPI billing, mobile OTP login, and city-level matching." },
];

const filters: Array<"All" | OpportunityType> = [
  "All",
  "Internship",
  "Fulltime",
  "Freelance",
];

const previewPlanIds = ["student", "company", "college"];

export function HomePage() {
  const [modeIndex, setModeIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<"All" | OpportunityType>("All");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setModeIndex((prev) => (prev + 1) % heroModes.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  const mode = heroModes[modeIndex];
  const visibleRoles =
    activeFilter === "All"
      ? opportunities
      : opportunities.filter((role) => role.type === activeFilter);

  const previewPlans = previewPlanIds
    .map((id) => pricingPlans.find((p) => p.id === id)!)
    .filter(Boolean);

  const goPrev = () =>
    setModeIndex((prev) => (prev - 1 + heroModes.length) % heroModes.length);
  const goNext = () => setModeIndex((prev) => (prev + 1) % heroModes.length);

  const getCardSlot = (idx: number) => {
    const diff = (idx - modeIndex + heroModes.length) % heroModes.length;
    if (diff === 0) return "is-active";
    if (diff === 1) return "is-next";
    if (diff === heroModes.length - 1) return "is-prev";
    return "is-back";
  };

  return (
    <>
      <section className="min-hero min-hero--postcard">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>EST · 2021</span>
          <span>500K+ VERIFIED</span>
          <span>CSN · MH · IN</span>
        </div>

        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>3-SIDED NETWORK</span>
          <span>500+ CAMPUSES</span>
          <span>LIVE · 2026</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">{mode.eyebrow}</span>
            <div className="min-mode-strip" role="tablist" aria-label="Switch view">
              {heroModes.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === modeIndex}
                  className={`min-mode-btn${idx === modeIndex ? " is-active" : ""}`}
                  onClick={() => setModeIndex(idx)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="postcard-stage">
            <div className="postcard-deck">
              {heroModes.map((slide, idx) => {
                const slot = getCardSlot(idx);
                const isActive = slot === "is-active";
                return (
                  <article
                    key={slide.id}
                    className={`postcard postcard--revolving ${slot}`}
                    aria-hidden={!isActive}
                  >
                    <div className="postcard-copy">
                      <span className="postcard-badge">
                        <span className="postcard-badge-dot" aria-hidden="true" />
                        {slide.badge}
                      </span>

                      {isActive ? (
                        <h1 className="postcard-title">
                          <em>{slide.italic}</em> {slide.bold}
                        </h1>
                      ) : (
                        <h2 className="postcard-title">
                          <em>{slide.italic}</em> {slide.bold}
                        </h2>
                      )}

                      <p className="postcard-sub">{slide.tagline}</p>

                      <div className="min-hero-ctas">
                        <a
                          className="btn btn-dark"
                          href={slide.primary.href}
                          tabIndex={isActive ? 0 : -1}
                        >
                          {slide.primary.label}
                          <ArrowRight size={15} />
                        </a>
                        <a
                          className="btn btn-outline btn-sm"
                          href={slide.secondary.href}
                          tabIndex={isActive ? 0 : -1}
                        >
                          {slide.secondary.label}
                        </a>
                      </div>

                      <div className="postcard-stats">
                        {slide.stats.map((stat) => (
                          <div key={stat.label} className="postcard-stat">
                            <strong>{stat.value}</strong>
                            <span>{stat.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="postcard-visual">
                      <div className="postcard-art-wrap">
                        <img
                          src={slide.image}
                          alt={slide.imageAlt}
                          width={1968}
                          height={1891}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="postcard-controls">
              <div className="postcard-dots" role="tablist" aria-label="Slide navigation">
                {heroModes.map((item, idx) => {
                  const active = idx === modeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-label={`Slide ${idx + 1}: ${item.label}`}
                      aria-selected={active}
                      className={`pc-dot${active ? " is-active" : ""}`}
                      onClick={() => setModeIndex(idx)}
                    >
                      {active && <span key={modeIndex} className="pc-progress" />}
                    </button>
                  );
                })}
                <span className="pc-counter">
                  {modeIndex + 1} / {heroModes.length}
                </span>
              </div>

              <div className="postcard-arrows">
                <button
                  type="button"
                  className="pc-arrow"
                  aria-label="Previous slide"
                  onClick={goPrev}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="pc-arrow"
                  aria-label="Next slide"
                  onClick={goNext}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-stats-band" aria-label="Platform metrics">
        <div className="site-container min-stats-row">
          <div className="min-stat">
            <span className="min-stat-val">500K+</span>
            <span className="min-stat-key">VERIFIED STUDENTS</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">500+</span>
            <span className="min-stat-key">PARTNER COLLEGES</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">250+</span>
            <span className="min-stat-key">HIRING COMPANIES</span>
          </div>
          <div className="min-stat">
            <span className="min-stat-val">100%</span>
            <span className="min-stat-key">VERIFIED LISTINGS</span>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <Reveal>
            <div className="min-sec-head">
              <span className="min-mono-label">01 / ECOSYSTEM</span>
              <h2>
                Built for <em>three</em> connected sides.
              </h2>
            </div>
          </Reveal>

          <div className="min-hairline-grid">
            {ecosystemRows.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 60}>
                <a className="min-eco-cell" href={item.href}>
                  <div className="min-eco-meta">
                    <span className="min-mono-label">{item.index}</span>
                    <span className="min-mono-label">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="min-arrow-link">
                    <span>{item.cta}</span>
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted" id="opportunities">
        <div className="site-container">
          <div className="min-sec-head min-sec-head--split">
            <div>
              <span className="min-mono-label">02 / LIVE OPENINGS</span>
              <h2>
                Featured <em>opportunities.</em>
              </h2>
            </div>

            <div className="min-filter-row" role="tablist" aria-label="Filter roles">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`min-filter-btn${activeFilter === filter ? " is-active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="min-role-list">
            {visibleRoles.map((role) => (
              <a key={role.id} className="min-role-row" href="/signin">
                <span className="min-role-type">{role.type}</span>
                <div className="min-role-main">
                  <strong>{role.title}</strong>
                  <span>{role.company} · {role.location}</span>
                </div>
                <span className="min-role-mode">{role.mode} · {role.duration}</span>
                <span className="min-role-pay">{role.compensation}</span>
                <ArrowUpRight size={18} className="min-role-arrow" />
              </a>
            ))}
          </div>

          <div className="min-list-foot">
            <span className="min-mono-label">100% VERIFIED COMPANIES</span>
            <a className="min-text-link" href="/student">
              View all openings
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">03 / PROCESS</span>
            <h2>
              How Internsland <em>works.</em>
            </h2>
          </div>

          <div className="min-steps-row">
            {steps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 55}>
                <div className="min-step">
                  <span className="min-step-idx">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head min-sec-head--split">
            <div>
              <span className="min-mono-label">04 / PRICING · INR</span>
              <h2>
                Simple, <em>transparent</em> plans.
              </h2>
            </div>
            <a className="min-text-link" href="/pricing">
              Compare all plans &amp; FAQs
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="min-pricing-row">
            {previewPlans.map((plan) => (
              <div
                key={plan.id}
                className={`min-price-col${plan.featured ? " is-featured" : ""}`}
              >
                <span className="min-mono-label">{plan.badge}</span>
                <h3>{plan.name}</h3>
                <div className="min-price-num">
                  <em>{plan.price}</em>
                  <span>{plan.period}</span>
                </div>
                <ul className="min-price-list">
                  {plan.features.slice(0, 4).map((feat) => (
                    <li key={feat}>
                      <Check size={13} strokeWidth={2.6} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className={`btn btn-sm ${plan.featured ? "btn-white" : "btn-dark"}`}
                  href={plan.ctaHref}
                >
                  {plan.ctaLabel}
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">05 / SAFEGUARDS</span>
            <h2>
              Built on <em>verification</em> and trust.
            </h2>
          </div>

          <div className="min-steps-row">
            {safeguards.map((item) => (
              <div key={item.code} className="min-step">
                <span className="min-mono-label">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">06 / VOICES</span>
            <h2>
              Stories from the <em>network.</em>
            </h2>
          </div>

          <div className="min-quotes-grid">
            {studentReviews.slice(0, 3).map((review) => (
              <blockquote key={review.name} className="min-quote">
                <p>“{review.quote}”</p>
                <footer>
                  <strong>{review.name}</strong>
                  <span className="min-mono-label">
                    {review.role} · {review.meta}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="min-closing">
        <div className="site-container min-closing-inner">
          <span className="min-mono-label">READY TO BEGIN · UNDER 2 MINUTES</span>
          <h2 className="min-closing-title">
            Build <em>your</em> future.
          </h2>
          <div className="min-hero-ctas">
            <a className="btn btn-dark btn-lg" href="/signin">
              Get Started Free
              <ArrowRight size={16} />
            </a>
            <a className="min-text-link" href="/companies">
              Hire Verified Talent
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
