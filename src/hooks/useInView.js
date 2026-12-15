import { useEffect, useState } from 'react';

// True while the element with `id` overlaps the viewport (shrunk by rootMargin).
// Returns false if the element doesn't exist on this page.
export default function useInView(id, rootMargin = '0px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [id, rootMargin]);

  return inView;
}
