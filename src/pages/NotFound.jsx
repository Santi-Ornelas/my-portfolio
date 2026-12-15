import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { notFound } from '../content';

export default function NotFound() {
  usePageMeta(notFound.meta);

  return (
    <>
      <Header basePath="/" />
      <main id="main" className="mx-auto flex min-h-[80svh] max-w-6xl flex-col items-start justify-center px-6 pt-header md:px-10">
        <h1 className="font-display text-5xl font-medium tracking-tightest md:text-7xl">{notFound.heading}</h1>
        <Button href="/" variant="dark" arrow className="mt-10">
          {notFound.cta}
        </Button>
      </main>
      <Footer basePath="/" />
    </>
  );
}
