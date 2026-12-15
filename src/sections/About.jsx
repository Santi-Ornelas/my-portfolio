import Reveal from '../components/Reveal';
import { about, proof } from '../content';

// About opens with a large statement next to the photo, then a row of proof points.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="about-heading" className="text-sm font-medium uppercase tracking-[0.2em] text-subtle">
          {about.heading}
        </h2>

        <div className="mt-8 grid items-center gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20">
          <Reveal>
            <p className="font-display text-3xl font-medium leading-tight tracking-tightest md:text-[2.75rem]">{about.lead}</p>
            <div className="mt-8 max-w-xl space-y-4 text-lg text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <img
              src={about.photo.src}
              alt={about.photo.alt}
              width="400"
              height="500"
              loading="lazy"
              className="aspect-[4/5] w-full max-w-sm rounded-[2rem] object-cover object-[50%_35%] md:ml-auto"
            />
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-8 sm:grid-cols-3 md:mt-28 md:gap-12">
          {proof.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 120} className="border-t border-line pt-8">
              <p className="font-display text-5xl font-medium tracking-tightest md:text-6xl">{item.value}</p>
              <p className="mt-3 text-muted">{item.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
