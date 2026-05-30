import { useRef, useEffect, useState } from 'react';

/**
 * Returns a ref to attach to any element.
 * The element receives a CSS transform based on scroll position,
 * creating a parallax depth illusion between sections.
 *
 * @param {number} speed  — parallax intensity. Positive = scroll slower than page (background),
 *                          negative = scroll faster (foreground). Typical range: -0.15 to 0.15
 */
export function useParallax(speed = 0.08) {
  const ref   = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect     = el.getBoundingClientRect();
      const viewH    = window.innerHeight;
      const centerY  = rect.top + rect.height / 2;
      const distFromCenter = centerY - viewH / 2;
      el.style.transform  = `translateY(${distFromCenter * speed}px)`;
      el.style.willChange = 'transform';
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(update);
    };

    update(); // initial position
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update,   { passive: true });

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [speed]);

  return ref;
}

/**
 * Track how far into the viewport an element has scrolled (0 → 1).
 * Useful for driving opacity, scale, or color transitions.
 */
export function useScrollProgress() {
  const ref      = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = Math.max(0, Math.min(1, 1 - rect.top / viewH));
      setProgress(p);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return [ref, progress];
}
