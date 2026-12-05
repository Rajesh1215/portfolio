export default function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16">
      <p className="label">{kicker || title}</p>
      <h2 className="mb-8 mt-2 text-3xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}
