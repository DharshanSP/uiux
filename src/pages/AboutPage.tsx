import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { aboutFaqs } from "../data/siteData";

const pillars = [
  {
    index: "01",
    tag: "MISSION",
    title: "Our Mission",
    text: "To bridge the gap between talent and opportunity by making internships accessible, simple, and rewarding.",
  },
  {
    index: "02",
    tag: "VISION",
    title: "Our Vision",
    text: "To build a future where every student has the opportunity to learn, grow, and build a successful career.",
  },
  {
    index: "03",
    tag: "VALUES",
    title: "Our Values",
    text: "Innovation · Inclusion · Impact — guiding every product decision for Indian campuses and hiring teams.",
  },
];

const audience = [
  { index: "01", title: "Students", text: "Discover verified internships and explore career opportunities.", href: "/student" },
  { index: "02", title: "Companies", text: "Find skilled candidates and simplify recruitment.", href: "/companies" },
  { index: "03", title: "Colleges", text: "Manage student placements and connect with hiring companies.", href: "/college" },
];

export function AboutPage() {
  return (
    <>
      <section className="min-hero min-hero--sub">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>ABOUT US</span>
          <span>EST · 2021</span>
        </div>
        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>CSN · MH · IN</span>
          <span>3-SIDED</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">01 / ABOUT INTERNSLAND</span>
            <span className="min-mono-label">CHHATRAPATI SAMBHAJINAGAR, INDIA</span>
          </div>

          <div className="min-hero-bottom">
            <h1 className="min-display min-display--sub">
              <span className="min-display-italic">Connecting</span>{" "}
              <span className="min-display-bold">talent.</span>
            </h1>

            <div className="min-hero-meta">
              <p className="min-hero-copy">
                Bringing students, companies, and colleges together to make
                internship discovery and campus hiring simple and transparent.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-hairline-grid">
            {pillars.map((item) => (
              <div key={item.index} className="min-eco-cell">
                <div className="min-eco-meta">
                  <span className="min-mono-label">{item.index}</span>
                  <span className="min-mono-label">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="min-solo-quote min-solo-quote--spaced">
            <span className="min-mono-label">WHO WE ARE</span>
            <blockquote>
              “Internsland connects students, companies, and colleges in one
              place—making internship discovery, recruitment, and placement
              management calm and accessible.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">02 / WHO WE CONNECT</span>
            <h2>
              One trusted <em>ecosystem.</em>
            </h2>
          </div>

          <div className="min-hairline-grid">
            {audience.map((item) => (
              <a key={item.index} className="min-eco-cell" href={item.href}>
                <span className="min-mono-label">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="min-arrow-link">
                  <span>Explore {item.title}</span>
                  <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section" id="contact-us">
        <div className="site-container">
          <div className="min-sec-head">
            <span className="min-mono-label">03 / CONTACT</span>
            <h2>
              Get in <em>touch.</em>
            </h2>
          </div>

          <div className="min-hairline-grid">
            <a className="min-eco-cell" href="mailto:internslandofficial@gmail.com">
              <span className="min-mono-label">EMAIL</span>
              <h3>Email Us</h3>
              <p>internslandofficial@gmail.com</p>
            </a>
            <a className="min-eco-cell" href="tel:+9108421538753">
              <span className="min-mono-label">PHONE</span>
              <h3>Call Us</h3>
              <p>+91 084215 38753</p>
            </a>
            <div className="min-eco-cell">
              <span className="min-mono-label">OFFICE</span>
              <h3>Visit Us</h3>
              <p>
                Beside Chetan Medicos, Shreya Nagar, New Usmanpura, Chhatrapati
                Sambhajinagar, Maharashtra 431005
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted" id="faq">
        <div className="site-container faq-wrap">
          <div className="min-sec-head">
            <span className="min-mono-label">04 / FAQ</span>
            <h2>
              Quick <em>answers.</em>
            </h2>
          </div>
          <FaqAccordion items={aboutFaqs} />
        </div>
      </section>

      <section className="min-closing">
        <div className="site-container min-closing-inner">
          <span className="min-mono-label">INTERNSLAND · 2026</span>
          <h2 className="min-closing-title">
            Build <em>together.</em>
          </h2>
          <a className="btn btn-dark btn-lg" href="/signin">
            Get Started
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
