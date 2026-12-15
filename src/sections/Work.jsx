import Section from '../components/Section';
import CaseStudyCard from '../components/CaseStudyCard';
import { work } from '../content';

// Cards are sticky on desktop, so each one slides up and stacks over the previous.
export default function Work() {
  return (
    <Section id="work" heading={work.heading} align="center">
      <div className="flex flex-col gap-8 md:gap-24">
        {work.cases.map((item, index) => (
          <CaseStudyCard key={item.title} index={index} {...item} labels={work.labels} />
        ))}
      </div>
    </Section>
  );
}
