import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "For Students", href: "/student" },
  { label: "For Companies", href: "/companies" },
  { label: "For Colleges", href: "/college", active: true },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`nav-shell${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="site-container nav-inner">
        <div className="nav-bar">
          <a className="nav-brand" href="/" aria-label="Internsland home">
            <span className="nav-logo">
              <img src="/images/Logo.png" alt="" width={44} height={44} />
            </span>
            <span className="nav-brand-name">Internsland</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link${link.active ? " is-active" : ""}`}
                aria-current={link.active ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="btn btn-ghost-light btn-sm" href="/login">
              Login
            </a>
            <a className="btn btn-white btn-sm" href="/signin">
              Get Started
              <ArrowRight size={15} />
            </a>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="nav-mobile">
              <nav className="nav-mobile-links" aria-label="Mobile">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`nav-link${link.active ? " is-active" : ""}`}
                    aria-current={link.active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="nav-mobile-actions">
                <a
                  className="btn btn-ghost-light btn-sm"
                  href="/login"
                  onClick={() => setOpen(false)}
                >
                  Login
                </a>
                <a
                  className="btn btn-white btn-sm"
                  href="/signin"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
        )}
      </div>
    </header>
  );
}
