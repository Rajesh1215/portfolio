import Link from "next/link";
import Section, { Tags } from "@/components/Section";
import Media, { asset } from "@/components/Media";
import { profile, experience, projects, moreProjects, skills, about, education } from "@/data/site";

// Hides placeholder values that still say TODO, so they never show on the live site.
const ready = (v) => (v && !String(v).startsWith("TODO") ? v : "");

function Label({ children }) {
  return <h2 className="text-xs font-semibold uppercase tracking-widest text-accent">{children}</h2>;
}

function Hero() {
  const { links } = profile;
  const job = experience[0];
  const buttons = [
    ready(links.resume) && { label: "Resume", href: asset(links.resume), primary: true },
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    ready(links.email) && { label: "Email", href: `mailto:${links.email}` },
  ].filter(Boolean);
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section className="grid items-start gap-4 py-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:py-5">
      {/* Who: photo, name, subline, links */}
      <aside className="rounded-2xl border border-border bg-surface p-4 lg:sticky lg:top-20">
        <div className="flex items-center gap-4 lg:block">
          {ready(profile.photo) ? (
            <img
              src={asset(profile.photo)}
              alt={profile.name}
              className="h-24 w-24 shrink-0 rounded-xl border border-border object-cover lg:aspect-square lg:h-auto lg:w-full"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-3xl font-bold text-accent lg:aspect-square lg:h-auto lg:w-full lg:text-6xl"
            >
              {initials}
            </div>
          )}
          <div className="lg:mt-5">
            <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
            <p className="mt-1 text-sm font-medium text-accent">{profile.role}</p>
            <p className="mt-1 text-sm text-muted">{profile.location}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">{profile.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {buttons.map((b) => (
            <a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className={
                b.primary
                  ? "rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-bg"
                  : "rounded-lg border border-border px-3 py-1.5 text-sm font-medium hover:bg-bg"
              }
            >
              {b.label}
            </a>
          ))}
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-lg font-bold">{s.value}</dt>
              <dd className="mt-0.5 text-[11px] leading-tight text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <div className="grid min-w-0 gap-4">
        {/* Experience, one line per highlight */}
        <div className="rounded-2xl border border-border bg-surface p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Label>Experience</Label>
            <span className="text-xs text-muted">{ready(job.period) || "Present"}</span>
          </div>
          <p className="mt-2 font-semibold">
            {job.role} · {job.company}
            <span className="ml-2 text-sm font-normal text-muted">{job.companyNote}</span>
          </p>
          <ul className="mt-2 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 xl:grid-cols-3">
            {job.highlights.map((h) => (
              <li key={h.title} className="border-l-2 border-accent/40 pl-3">
                <span className="font-medium">{h.title}</span>
                <span className="block text-muted">{h.oneLine}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills, one line per group */}
        <div id="skills" className="scroll-mt-20 rounded-2xl border border-border bg-surface p-4">
          <Label>Skills</Label>
          <dl className="mt-2 grid gap-1.5 text-sm">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-4 sm:grid-cols-[150px_1fr]">
                <dt className="font-medium">{s.group}</dt>
                <dd className="text-muted">{s.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Projects, one card each */}
        <div className="rounded-2xl border border-border bg-surface p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Label>Projects</Label>
            <a href="#projects" className="text-xs text-muted hover:text-text">
              Details below ↓
            </a>
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}/`} className="group min-w-0">
                {p.cover ? (
                  <img
                    src={asset(p.cover)}
                    alt=""
                    className="aspect-video w-full rounded-lg border border-border object-cover"
                  />
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-border bg-accent-soft text-lg font-semibold text-accent">
                    {p.title}
                  </div>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <h3 className="truncate text-sm font-semibold group-hover:text-accent">{p.shortTitle || p.title}</h3>
                  {p.status && (
                    <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
                      {p.status}
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{p.oneLiner}</p>
              </Link>
            ))}
          </div>
          <p className="mt-3 border-t border-border pt-2.5 text-xs text-muted">
            <span className="font-medium text-text">Also built: </span>
            {moreProjects.map((p, i) => (
              <span key={p.title}>
                {i > 0 && " · "}
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.company}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl font-semibold">
              {job.role} · {job.company}
              <span className="ml-2 text-base font-normal text-muted">{job.companyNote}</span>
            </h3>
            <span className="text-sm text-muted">{ready(job.period) || "Present"}</span>
          </div>
          <p className="mt-3 max-w-3xl text-muted">{job.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {job.highlights.map((h) => (
              <div key={h.title} className="rounded-xl border border-border bg-surface p-5">
                <h4 className="font-semibold">{h.title}</h4>
                <p className="mt-2 text-sm text-muted">{h.text}</p>
                {h.metric && <p className="mt-3 text-sm font-medium text-accent">{h.metric}</p>}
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
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}/`}
            className={`group rounded-2xl border border-border bg-surface p-5 transition hover:border-accent ${
              i === 0 ? "md:col-span-2" : ""
            }`}
          >
            <Media src={p.cover} label={`${p.title} preview`} />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold group-hover:text-accent">{p.title}</h3>
              {p.status && (
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                  {p.status}
                </span>
              )}
            </div>
            <p className="mt-2 text-muted">{p.oneLiner}</p>
            <div className="mt-4">
              <Tags items={p.tags} />
            </div>
            <p className="mt-4 text-sm font-medium text-accent">Read the case study →</p>
          </Link>
        ))}
      </div>

      <h3 className="mb-4 mt-14 text-lg font-semibold">More projects</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => {
          const body = (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-semibold">{p.title}</h4>
                <span className="text-xs text-muted">{p.year}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </>
          );
          const cls = "rounded-xl border border-border p-4";
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className={`${cls} hover:border-accent`}>
              {body}
            </a>
          ) : (
            <div key={p.title} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-3xl space-y-4 text-muted sm:text-lg">
        {about.paragraphs.filter(ready).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-10">
        <h3 className="mb-3 font-semibold">Education</h3>
        {education.map((e) => (
          <p key={e.degree} className="text-muted">
            {[e.degree, e.school, e.period].filter(ready).join(" · ")}
          </p>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const { links } = profile;
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-2xl font-semibold">Building something with AI agents or generative models? Let's talk.</p>
      <div className="mt-6 flex flex-wrap gap-4 text-accent">
        {links.email && <a href={`mailto:${links.email}`}>{links.email}</a>}
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </Section>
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
