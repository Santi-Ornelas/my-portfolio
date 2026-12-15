import { useEffect, useState } from 'react';

// True while any [data-tone="dark"] element sits under the fixed header strip,
// so the header can switch to its dark style over black sections.
export default function useDarkUnderHeader(headerHeight = 72) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-tone="dark"]')];
    if (elements.length === 0) return undefined;

    const underHeader = new Set();
    let observer;

    // The observed band is the top `headerHeight` px of the viewport; rebuild it when the viewport changes.
    const observe = () => {
      observer?.disconnect();
      underHeader.clear();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => (entry.isIntersecting ? underHeader.add(entry.target) : underHeader.delete(entry.target)));
          setDark(underHeader.size > 0);
        },
        { rootMargin: `0px 0px -${window.innerHeight - headerHeight}px 0px` }
      );
      elements.forEach((element) => observer.observe(element));
    };

    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [headerHeight]);

  return dark;
}
