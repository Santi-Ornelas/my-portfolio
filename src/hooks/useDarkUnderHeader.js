import { useEffect, useState } from 'react';

// True while a [data-tone="dark"] element is the one starting right below the fixed header,
// so the header takes on the look of the section the visitor is entering.
export default function useDarkUnderHeader(headerHeight = 72) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-tone="dark"]')];
    if (elements.length === 0) return undefined;

    const underHeader = new Set();
    let observer;

    // Watch a 1px line just below the header (not the strip behind it): after an #anchor jump the section
    // lands exactly at the header line, and the strip behind the header still shows the previous section.
    const observe = () => {
      observer?.disconnect();
      underHeader.clear();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => (entry.isIntersecting ? underHeader.add(entry.target) : underHeader.delete(entry.target)));
          setDark(underHeader.size > 0);
        },
        { rootMargin: `-${headerHeight + 1}px 0px -${window.innerHeight - headerHeight - 2}px 0px` }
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
