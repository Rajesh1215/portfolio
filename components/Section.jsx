export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-16">
      <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-accent">{title}</h2>
      {children}
    </section>
  );
}

export function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
