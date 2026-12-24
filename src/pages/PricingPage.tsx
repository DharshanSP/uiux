import { ArrowRight, Check } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { pricingFaqs, pricingPlans } from "../data/siteData";

export function PricingPage() {
  return (
    <>
      <section className="min-hero min-hero--sub">
        <div className="min-rail min-rail--left" aria-hidden="true">
          <span>INR BILLING</span>
          <span>+ 18% GST</span>
        </div>
        <div className="min-rail min-rail--right" aria-hidden="true">
          <span>NO HIDDEN FEES</span>
          <span>TAX INVOICES</span>
        </div>

        <div className="site-container min-hero-inner">
          <div className="min-hero-top">
            <span className="min-mono-label">01 / TRANSPARENT PRICING</span>
            <span className="min-mono-label">FREE WITH COLLEGE INVITE CODE</span>
          </div>

          <div className="min-hero-bottom">
            <h1 className="min-display min-display--sub">
              <span className="min-display-italic">Simple</span>{" "}
              <span className="min-display-bold">pricing.</span>
            </h1>

            <div className="min-hero-meta">
              <p className="min-hero-copy">
                Predictable annual plans in INR. 18% GST is applied at checkout
                with instant tax invoices for every role.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="min-section">
        <div className="site-container">
          <div className="min-pricing-row min-pricing-row--4">
            {pricingPlans.map((plan) => (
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
                <p className="min-price-desc">{plan.summary}</p>
                <ul className="min-price-list">
                  {plan.features.map((feat) => (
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
                <span className="min-mono-label min-price-note">{plan.footnote}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-section min-section--tinted" id="faq">
        <div className="site-container faq-wrap">
          <div className="min-sec-head">
            <span className="min-mono-label">02 / PRICING FAQ</span>
            <h2>
              Common billing <em>questions.</em>
            </h2>
          </div>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>
    </>
  );
}
