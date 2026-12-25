import { useEffect, useRef, type CSSProperties } from "react";

const DOT_COUNT = 16;

export function ScrollGlow() {
  const target = useRef(0);
  const current = useRef(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;

    const apply = (progress: number, velocity: number) => {
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--scroll-velocity", velocity.toFixed(3));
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
      if (frame.current === null) {
        frame.current = window.requestAnimationFrame(tick);
      }
    };

    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      target.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      start();
    };

    const max = root.scrollHeight - window.innerHeight;
    target.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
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

  return (
    <>
      <div className="screen-dots" aria-hidden="true" />
      <div className="scroll-rail" aria-hidden="true">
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
