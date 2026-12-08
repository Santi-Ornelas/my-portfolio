import Page from '../components/Page';
import InterestTile from '../components/InterestTile';
import { beyond } from '../content';

export default function Beyond({ meta, heading, next }) {
  return (
    <Page meta={meta} heading={heading} next={next}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {beyond.tiles.map((tile) => (
          <InterestTile key={tile.title} {...tile} />
        ))}
      </ul>
    </Page>
  );
}
