import Page from '../components/Page';
import TimelineItem from '../components/TimelineItem';
import { experience } from '../content';

export default function Experience({ meta, heading, next }) {
  return (
    <Page meta={meta} heading={heading} next={next}>
      <ol>
        {experience.roles.map((role) => (
          <TimelineItem key={`${role.title}-${role.org}`} {...role} />
        ))}
      </ol>

      <h2 className="mt-16 font-display text-2xl tracking-tight md:text-3xl">{experience.educationHeading}</h2>
      <ul className="mt-6">
        {experience.education.map((item) => (
          <TimelineItem key={item.title} {...item} />
        ))}
      </ul>
    </Page>
  );
}
