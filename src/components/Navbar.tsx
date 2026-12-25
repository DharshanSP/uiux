import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useRouter } from "../router";

const links = [
  { label: "Home", href: "/" },
  { label: "For Students", href: "/student" },
  { label: "For Companies", href: "/companies" },
  { label: "For Colleges", href: "/college" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
];

export function Navbar() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const shellRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const activeIndex = links.findIndex((link) => link.href === path);
  const targetIndex = hoveredIndex ?? (activeIndex >= 0 ? activeIndex : -1);

  const updatePill = useCallback((index: number) => {
    if (index < 0) {
      setPill((prev) => ({ ...prev, ready: false }));
      return;
    }
    const nav = navRef.current;
    const el = linkRefs.current[index];
    if (!nav || !el) return;
    setPill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    updatePill(targetIndex);
  }, [targetIndex, path, updatePill]);

  useEffect(() => {
    const onResize = () => updatePill(targetIndex);
    window.addEventListener("resize", onResize);
    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updatePill(targetIndex);
      });
    }
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
  }, [targetIndex, updatePill]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1060) setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      <div
        className={`nav-backdrop${open ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <header
        ref={shellRef}
        className={`nav-shell${scrolled || open ? " is-scrolled" : ""}`}
      >
        <div className="site-container nav-inner">
          <a className="nav-brand" href="/" aria-label="Internsland home">
            <span className="nav-logo">
              <img src="/images/Logo.png" alt="" width={40} height={40} />
            </span>
            <span className="nav-brand-name">Internsland</span>
          </a>

          <nav
            ref={navRef}
            className="nav-links"
            aria-label="Primary"
            onMouseLeave={() => setHoveredIndex(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setHoveredIndex(null);
              }
            }}
          >
            <span
              className={`nav-pill-indicator${pill.ready ? " is-ready" : ""}`}
              aria-hidden="true"
              style={{
                width: `${pill.width}px`,
                transform: `translateX(${pill.left}px)`,
              }}
            />
            {links.map((link, index) => {
              const isCurrent = index === activeIndex;
              const highlighted = index === targetIndex;
              return (
                <a
                  key={link.href}
                  ref={(node) => {
                    linkRefs.current[index] = node;
                  }}
                  href={link.href}
                  className={`nav-link${highlighted ? " is-highlighted" : ""}`}
                  aria-current={isCurrent ? "page" : undefined}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onFocus={() => setHoveredIndex(index)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a className="nav-login" href="/login">
              Login
            </a>
            <a className="btn btn-dark btn-sm" href="/signin">
              Get Started
              <ArrowRight size={14} />
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        <div
          className={`site-container nav-mobile-wrap${open ? " is-open" : ""}`}
          aria-hidden={!open}
        >
          <div id="mobile-menu" className="nav-mobile">
            <nav className="nav-mobile-links" aria-label="Mobile">
              {links.map((link) => {
                const isCurrent = link.href === path;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`nav-link${isCurrent ? " is-active" : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <div className="nav-mobile-actions">
              <a
                className="btn btn-outline btn-sm"
                href="/login"
                onClick={() => setOpen(false)}
              >
                Login
              </a>
              <a
                className="btn btn-dark btn-sm"
                href="/signin"
                onClick={() => setOpen(false)}
              >
                Get Started
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
