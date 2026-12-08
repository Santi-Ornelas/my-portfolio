import NextPageLink from './NextPageLink';
import usePageMeta from '../hooks/usePageMeta';

// Shared frame for every inner page: meta tags, h1, content, then "Next →".
export default function Page({ meta, heading, next, children }) {
  usePageMeta(meta);

  return (
    <article className="py-16 motion-safe:animate-enter md:py-24">
      <h1 className="font-display text-4xl tracking-tight md:text-6xl">{heading}</h1>
      <div className="mt-10 md:mt-14">{children}</div>
      {next && <NextPageLink to={next.path} label={next.label} />}
    </article>
  );
}
