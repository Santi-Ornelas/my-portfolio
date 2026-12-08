import { useEffect } from 'react';

// Updates the existing <title> and description tags in place, so each route
// has its own values without duplicating the static tags from index.html.
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
