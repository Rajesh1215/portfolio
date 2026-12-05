import Link from "next/link";
import { notFound } from "next/navigation";
import Media, { Gallery } from "@/components/Media";
import LossChart from "@/components/LossChart";
import { lossSeries } from "@/data/diffusion-loss";
import { Tags } from "@/components/Section";
import { projects, profile } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} · ${profile.name}`, description: p.oneLiner } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-3xl py-14">
      <Link href="/#projects" className="text-sm text-muted hover:text-text">
        ← All projects
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h1>
        {p.status && (
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">{p.status}</span>
        )}
      </div>
      <p className="mt-3 text-lg text-muted">{p.oneLiner}</p>
      <div className="mt-5">
        <Tags items={p.tags} />
      </div>
      {p.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-surface"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}

      {p.stats?.length > 0 && (
        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {p.stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-surface p-4">
              <dt className="text-2xl font-bold">{s.value}</dt>
              <dd className="mt-1 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <Media
        src={p.video || p.cover}
        poster={p.video ? p.cover : undefined}
        label={p.videoLabel || `${p.title} preview`}
        className="mt-10"
      />
      {p.videoLabel && p.video && <p className="mt-2 text-sm text-muted">{p.videoLabel}</p>}

      {p.sections.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="text-xl font-semibold">{s.heading}</h2>
          {s.text && <p className="mt-3 text-muted">{s.text}</p>}
          {s.list && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {"media" in s && (
            <Media
              src={s.media}
              poster={s.poster}
              label={s.mediaLabel}
              vertical={s.vertical}
              className={`mt-5 ${s.vertical ? "max-w-[300px]" : ""}`}
            />
          )}
          {s.media && s.mediaLabel && <p className="mt-2 text-sm text-muted">{s.mediaLabel}</p>}
          {s.chart === "diffusion-loss" && <LossChart series={lossSeries} caption={s.chartCaption} />}
          {s.gallery && <Gallery items={s.gallery} vertical={s.vertical !== false} className="mt-5" />}
        </section>
      ))}
    </article>
  );
}
