import Page from '../components/Page';
import CaseStudy from '../components/CaseStudy';
import { work } from '../content';

export default function Work({ meta, heading, next }) {
  return (
    <Page meta={meta} heading={heading} next={next}>
      {work.cases.map((item) => (
        <CaseStudy key={item.title} {...item} labels={work.labels} />
      ))}
    </Page>
  );
}
