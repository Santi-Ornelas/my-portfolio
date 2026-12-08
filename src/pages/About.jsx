import Page from '../components/Page';
import { about } from '../content';

export default function About({ meta, heading, next }) {
  return (
    <Page meta={meta} heading={heading} next={next}>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem] md:gap-16">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <img
          src={about.photo.src}
          alt={about.photo.alt}
          width="256"
          height="320"
          className="aspect-[4/5] w-48 rounded-2xl object-cover object-top md:w-full"
        />
      </div>
    </Page>
  );
}
