import Section from '../components/Section';
import InterestTile from '../components/InterestTile';
import { beyond } from '../content';

export default function Beyond() {
  return (
    <Section id="beyond" heading={beyond.heading} tone="dark">
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
        {beyond.tiles.map((tile, index) => (
          <InterestTile key={tile.title} {...tile} delay={(index % 2) * 120} />
        ))}
      </ul>
    </Section>
  );
}
