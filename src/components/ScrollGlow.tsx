import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

const DOT_COUNT = 16;

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function ScrollGlow() {
  const target = useRef(0);
  const current = useRef(0);
  const frame = useRef<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const rail = railRef.current;
    const reduced = prefersReducedMotion();

    const apply = (progress: number, velocity: number) => {
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--scroll-velocity", velocity.toFixed(3));
      rail?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };

    const readTarget = () => {
      const max = root.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const tick = () => {
      const diff = target.current - current.current;
      current.current += diff * 0.16;
      const velocity = Math.min(1, Math.abs(diff) * 9);

      if (Math.abs(diff) < 0.0008) {
        current.current = target.current;
        apply(current.current, 0);
        frame.current = null;
        return;
      }

      apply(current.current, velocity);
      frame.current = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame.current !== null) return;
      if (reduced) {
        current.current = target.current;
        apply(current.current, 0);
        return;
      }
      frame.current = window.requestAnimationFrame(tick);
    };

    const update = () => {
      target.current = readTarget();
      start();
    };

    target.current = readTarget();
    current.current = target.current;
    apply(current.current, 0);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
      if (frame.current !== null) {
        window.cancelAnimationFrame(frame.current);
      }
    };
  }, []);

  const scrollToProgress = (progress: number) => {
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    window.scrollTo({ top: Math.round(progress * max) });
  };

  const progressFromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return 0;
    const rect = rail.getBoundingClientRect();
    if (rect.height <= 0) return 0;
    return Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    scrollToProgress(progressFromPointer(event));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    scrollToProgress(progressFromPointer(event));
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const root = document.documentElement;
    const reduce = prefersReducedMotion();
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

    switch (event.key) {
      case "ArrowDown":
        window.scrollBy({ top: 120, behavior });
        break;
      case "ArrowUp":
        window.scrollBy({ top: -120, behavior });
        break;
      case "PageDown":
        window.scrollBy({ top: window.innerHeight * 0.85, behavior });
        break;
      case "PageUp":
        window.scrollBy({ top: -window.innerHeight * 0.85, behavior });
        break;
      case "Home":
        window.scrollTo({ top: 0, behavior });
        break;
      case "End":
        window.scrollTo({ top: root.scrollHeight, behavior });
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <>
      <div className="screen-dots" aria-hidden="true" />
      <div
        ref={railRef}
        className="scroll-rail"
        role="scrollbar"
        aria-label="Page scroll position"
        aria-orientation="vertical"
        aria-controls="main-content"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="scroll-rail-track">
          {Array.from({ length: DOT_COUNT }, (_, index) => (
            <span
              key={index}
              className="scroll-rail-dot"
              style={{ "--i": index } as CSSProperties}
            />
          ))}
        </div>
        <div className="scroll-rail-fill" />
        <span className="scroll-rail-head" />
      </div>
    </>
  );
}
