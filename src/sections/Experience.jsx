import Section from '../components/Section';
import TimelineItem from '../components/TimelineItem';
import { experience } from '../content';

export default function Experience() {
  return (
    <Section id="experience" heading={experience.heading}>
      <ol className="border-t border-line">
        {experience.roles.map((role) => (
          <TimelineItem key={`${role.title}-${role.org}`} {...role} />
        ))}
      </ol>

      <h3 className="mt-20 text-sm font-medium uppercase tracking-[0.2em] text-subtle">{experience.educationHeading}</h3>
      <ul className="mt-6 border-t border-line">
        {experience.education.map((item) => (
          <TimelineItem key={item.title} {...item} size="small" />
        ))}
      </ul>
    </Section>
  );
}
