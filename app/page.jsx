import Link from "next/link";
import Section, { Tags } from "@/components/Section";
import { asset } from "@/components/Media";
import { profile, experience, projects, moreProjects, skills, about, education } from "@/data/site";

// Hides placeholder values that still say TODO, so they never show on the live site.
const ready = (v) => (v && !String(v).startsWith("TODO") ? v : "");

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");

const icons = {
  GitHub: (
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  ),
  LinkedIn: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  ),
};

function Hero() {
  const { links } = profile;
  const job = experience[0];
  const buttons = [
    ready(links.resume) && { label: "Resume", href: asset(links.resume) },
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    ready(links.email) && { label: "Email", href: `mailto:${links.email}` },
  ].filter(Boolean);

  return (
    <section className="grid items-start gap-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)]">
      {/* Who: photo, name, subline, links */}
      <aside className="card rise relative overflow-hidden p-4 lg:sticky lg:top-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full opacity-60 blur-3xl"
          style={{ background: "var(--glow-1)" }}
        />
        <div className="relative flex items-center gap-4 lg:block">
          <div className="shrink-0 rounded-2xl p-[2px]" style={{ background: "var(--grad)" }}>
            {ready(profile.photo) ? (
              <img
                src={asset(profile.photo)}
                alt={profile.name}
                className="h-24 w-24 rounded-[14px] object-cover lg:aspect-square lg:h-auto lg:w-full"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid h-24 w-24 place-items-center rounded-[14px] bg-surface lg:aspect-square lg:h-auto lg:w-full"
              >
                <span className="grad-text text-3xl font-bold tracking-tight lg:text-7xl">{initials}</span>
              </div>
            )}
          </div>
          <div className="lg:mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
              <span className="live-dot" />
              {profile.location}
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight lg:text-[1.7rem]">{profile.name}</h1>
            <p className="grad-text mt-1 text-sm font-semibold leading-snug">{profile.role}</p>
          </div>
        </div>
        <p className="relative mt-3 text-sm leading-relaxed text-muted">{profile.tagline}</p>
        <div className="relative mt-4 flex flex-wrap gap-2">
          {buttons.map((b, i) => (
            <a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                i === 0
                  ? "text-white shadow-[0_8px_24px_-10px_var(--glow-1)] hover:opacity-90"
                  : "border border-border hover:border-accent hover:text-accent"
              }`}
              style={i === 0 ? { background: "linear-gradient(110deg,#4f46e5,#7c3aed 55%,#0891b2)" } : undefined}
            >
              {icons[b.label] && (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                  {icons[b.label]}
                </svg>
              )}
              {b.label}
            </a>
          ))}
        </div>
        <dl className="relative mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="grad-text text-lg font-bold">{s.value}</dt>
              <dd className="mt-0.5 text-[11px] leading-tight text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <div className="grid min-w-0 gap-4">
        {/* Experience, one line per highlight */}
        <div className="card rise p-4" style={{ "--d": "80ms" }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed 50%,#0891b2)" }}
              >
                {job.company[0]}
              </span>
              <div>
                <p className="label">experience</p>
                <p className="text-[15px] font-semibold leading-tight">
                  {job.role} · {job.company}
                  <span className="ml-2 text-sm font-normal text-muted">{job.companyNote}</span>
                </p>
              </div>
            </div>
            <span className="chip font-mono">{ready(job.period) || "Present"}</span>
          </div>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 xl:grid-cols-3">
            {job.highlights.map((h, i) => (
              <li key={h.title} title={h.oneLine} className="min-w-0 rounded-xl border border-border bg-bg/40 px-3 py-1.5 transition hover:border-accent/50">
                <span className="mr-2 font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium">{h.title}</span>
                <span className="line-clamp-2 block text-[13px] leading-snug text-muted">{h.oneLine}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills, one row of chips per group */}
        <div id="skills" className="card rise scroll-mt-24 p-4" style={{ "--d": "160ms" }}>
          <p className="label">skills</p>
          <dl className="mt-2 grid gap-1.5">
            {skills.map((s) => (
              <div key={s.group} className="grid items-center gap-x-3 gap-y-1 sm:grid-cols-[132px_1fr]">
                <dt className="text-sm font-medium">{s.group}</dt>
                <dd className="flex flex-wrap gap-1">
                  {s.items.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Projects, one card each */}
        <div className="card rise p-4" style={{ "--d": "240ms" }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="label">projects</p>
            <a href="#projects" className="font-mono text-[11px] text-muted hover:text-accent">
              case studies ↓
            </a>
          </div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}/`}
                className="card-hover group min-w-0 rounded-xl border border-border bg-bg/40 p-2"
              >
                <div className="relative overflow-hidden rounded-lg">
                  {p.cover ? (
                    <img
                      src={asset(p.cover)}
                      alt=""
                      className="aspect-[16/7] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="grid aspect-[16/7] w-full place-items-center text-lg font-semibold text-white"
                      style={{ background: "linear-gradient(135deg,#312e81,#5b21b6 50%,#155e75)" }}
                    >
                      {p.title}
                    </div>
                  )}
                  {p.status && (
                    <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur">
                      {p.status}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                  <h3 className="truncate text-sm font-semibold transition group-hover:text-accent">
                    {p.shortTitle || p.title}
                  </h3>
                  <span className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">→</span>
                </div>
                <p className="mt-0.5 line-clamp-2 px-0.5 text-xs leading-snug text-muted">{p.oneLiner}</p>
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
            <span className="mr-1 font-mono text-[11px] text-muted">also built</span>
            {moreProjects.map((p) =>
              p.href ? (
                <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="chip transition hover:border-accent hover:text-accent">
                  {p.title} ↗
                </a>
              ) : (
                <span key={p.title} className="chip">
                  {p.title}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Where I've worked" kicker="experience">
      {experience.map((job) => (
        <article key={job.company}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl font-semibold tracking-tight">
              {job.role} · {job.company}
              <span className="ml-2 text-base font-normal text-muted">{job.companyNote}</span>
            </h3>
            <span className="chip font-mono">{ready(job.period) || "Present"}</span>
          </div>
          <p className="mt-3 max-w-3xl text-muted">{job.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {job.highlights.map((h, i) => (
              <div key={h.title} className="card card-hover p-5">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-1 font-semibold">{h.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
                {ready(h.metric) && <p className="mt-3 text-sm font-medium text-accent">{h.metric}</p>}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Tags items={job.stack} />
          </div>
        </article>
      ))}
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Things I've built" kicker="projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}/`}
            className="card card-hover group p-4"
          >
            <div className="overflow-hidden rounded-xl">
              {p.cover ? (
                <img
                  src={asset(p.cover)}
                  alt={`${p.title} preview`}
                  className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className="grid aspect-video w-full place-items-center text-3xl font-semibold text-white"
                  style={{ background: "linear-gradient(135deg,#312e81,#5b21b6 50%,#155e75)" }}
                >
                  {p.title}
                </div>
              )}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold tracking-tight transition group-hover:text-accent">{p.title}</h3>
              {p.status && <span className="chip font-mono text-accent">{p.status}</span>}
            </div>
            <p className="mt-2 text-muted">{p.oneLiner}</p>
            <div className="mt-4">
              <Tags items={p.tags} />
            </div>
            <p className="mt-4 font-mono text-xs text-accent">read the case study →</p>
          </Link>
        ))}
      </div>

      <p className="label mt-14">more projects</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => {
          const body = (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-semibold">{p.title}</h4>
                <span className="font-mono text-xs text-muted">{p.year}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </>
          );
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="card card-hover p-4">
              {body}
            </a>
          ) : (
            <div key={p.title} className="card p-4">
              {body}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function About() {
  const paragraphs = about.paragraphs.filter(ready);
  const edu = education.map((e) => [e.degree, e.school, e.period].filter(ready).join(" · ")).filter(Boolean);
  return (
    <Section id="about" title="About me" kicker="about">
      <div className="max-w-3xl space-y-4 text-muted sm:text-lg">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {edu.length > 0 && (
        <div className="mt-10">
          <p className="label">education</p>
          {edu.map((e) => (
            <p key={e} className="mt-2 text-muted">
              {e}
            </p>
          ))}
        </div>
      )}
    </Section>
  );
}

function Contact() {
  const { links } = profile;
  return (
    <section id="contact" className="py-16">
      <div className="card relative overflow-hidden p-8 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--glow-1)" }}
        />
        <p className="label relative">contact</p>
        <p className="relative mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Building something with <span className="grad-text">AI agents or generative models</span>? Let's talk.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          {ready(links.email) && (
            <a href={`mailto:${links.email}`} className="chip px-4 py-1.5 text-sm hover:border-accent hover:text-accent">
              {links.email}
            </a>
          )}
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="chip px-4 py-1.5 text-sm hover:border-accent hover:text-accent">
            LinkedIn ↗
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="chip px-4 py-1.5 text-sm hover:border-accent hover:text-accent">
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
