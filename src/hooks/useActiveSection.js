import { useCallback, useEffect, useRef, useState } from 'react';

// Tracks which section is being read, to highlight an in-page navigation.
// `ids` must be a stable array, in page order.
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null);
  // A clicked link stays highlighted until the reader scrolls again, because
  // sections near the bottom of the page can never reach the top.
  const pinnedAt = useRef(null);

  useEffect(() => {
    const update = () => {
      if (pinnedAt.current !== null) {
        if (Math.abs(window.scrollY - pinnedAt.current) < 4) return;
        pinnedAt.current = null;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // A section counts as current once its top passes the upper part of the screen.
      const line = window.innerHeight * 0.3;
      const passed = ids.filter(
        (id) => document.getElementById(id)?.getBoundingClientRect().top <= line,
      );
      setActiveId(atBottom ? ids.at(-1) : (passed.at(-1) ?? null));
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  const select = useCallback((id) => {
    const section = document.getElementById(id);
    if (!section) return;

    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target = section.getBoundingClientRect().top + window.scrollY - margin;
    pinnedAt.current = Math.max(0, Math.min(target, maxScroll));
    setActiveId(id);
  }, []);

  return [activeId, select];
}
