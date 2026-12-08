export default function TimelineItem({ title, org, dates, impact }) {
  return (
    <li className="grid gap-1 border-t border-line py-5 md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="text-sm text-muted md:pt-0.5">{dates}</p>
      <div>
        <h3 className="font-medium">
          {title} <span className="font-normal text-muted">· {org}</span>
        </h3>
        {impact && <p className="mt-1 text-muted">{impact}</p>}
      </div>
    </li>
  );
}
