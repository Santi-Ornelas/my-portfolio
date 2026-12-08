export default function InterestTile({ title, line }) {
  return (
    <li className="rounded-2xl bg-surface p-6 ring-1 ring-inset ring-line md:p-8">
      <h2 className="font-display text-xl tracking-tight md:text-2xl">{title}</h2>
      <p className="mt-2 text-muted">{line}</p>
    </li>
  );
}
