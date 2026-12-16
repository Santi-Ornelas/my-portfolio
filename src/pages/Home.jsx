import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Experience from '../sections/Experience';
import Work from '../sections/Work';
import Beyond from '../sections/Beyond';
import Marathon from '../sections/Marathon';
import Contact from '../sections/Contact';
import usePageMeta from '../hooks/usePageMeta';
import { site } from '../content';

export default function Home() {
  usePageMeta(site.meta);

  return (
    <>
      <Header overHero />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Beyond />
        <Marathon />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
