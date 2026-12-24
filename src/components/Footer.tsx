import { Mail, MapPin, Phone } from "lucide-react";

const platformLinks = [
  { label: "Home", href: "/" },
  { label: "For Students", href: "/student" },
  { label: "For Companies", href: "/companies" },
  { label: "For Colleges", href: "/college" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
];

const supportLinks = [
  { label: "Login", href: "/login" },
  { label: "Get Started", href: "/signin" },
  { label: "Student Login", href: "/student/login" },
  { label: "College Login", href: "/college/login" },
  { label: "Company Sign Up", href: "/signin/company" },
  { label: "Super Admin", href: "/admin/login" },
  { label: "FAQs", href: "/about#faq" },
  { label: "Contact Us", href: "/about#contact-us" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/indux-technology/posts/?feedView=all",
    icon: "/images/Icon/LinkedIn.png",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: "/images/Icon/Instagram.png",
  },
  {
    label: "Google",
    href: "https://www.google.com",
    icon: "/images/Icon/Google.png",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-accent" aria-hidden="true" />
      <span className="footer-glow footer-glow--a" aria-hidden="true" />
      <span className="footer-glow footer-glow--b" aria-hidden="true" />

      <div className="site-container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <span className="footer-logo">
                <img src="/images/Logo.png" alt="" width={38} height={38} />
              </span>
              <h4>Internsland</h4>
            </div>
            <p className="footer-tag">Connect. Collaborate. Grow.</p>
            <p className="footer-desc">
              India&rsquo;s three-sided hiring platform connecting verified
              students, colleges, and fast-growing companies in one trusted
              ecosystem.
            </p>
            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="social-btn"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <img src={social.icon} alt="" width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-label="Platform">
            <h5>Platform</h5>
            <ul className="footer-links">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Portals and support">
            <h5>Portals &amp; Support</h5>
            <ul className="footer-links">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h5>Get in Touch</h5>
            <ul className="footer-contact">
              <li>
                <a href="mailto:internslandofficial@gmail.com">
                  <span className="contact-icon">
                    <Mail size={15} />
                  </span>
                  <span>internslandofficial@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+9108421538753">
                  <span className="contact-icon">
                    <Phone size={15} />
                  </span>
                  <span>+91 084215 38753</span>
                </a>
              </li>
              <li>
                <a href="/about#contact-us">
                  <span className="contact-icon">
                    <MapPin size={15} />
                  </span>
                  <span>
                    New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra 431005
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Internsland. All rights reserved.</p>
          <p>Built for Indian Campuses, Freshers &amp; Fast-Growing Teams</p>
        </div>
      </div>
    </footer>
  );
}
