import Link from "next/link";
import Section, { Tags } from "@/components/Section";
import Media, { asset } from "@/components/Media";
import { profile, experience, projects, moreProjects, skills, about, education } from "@/data/site";

function Hero() {
  const { links } = profile;
  const buttons = [
    links.resume && { label: "Resume", href: asset(links.resume), primary: true },
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    links.email && { label: "Email", href: `mailto:${links.email}` },
  ].filter(Boolean);

  return (
    <section className="grid items-center gap-10 py-20 sm:py-28 md:grid-cols-[1fr_auto]">
      <div>
        <p className="mb-3 text-sm text-muted">{profile.location}</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
        <p className="mt-3 text-lg font-medium text-accent sm:text-xl">{profile.role}</p>
        <p className="mt-5 max-w-2xl text-muted sm:text-lg">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {buttons.map((b) => (
            <a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className={
                b.primary
                  ? "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg"
                  : "rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-surface"
              }
            >
              {b.label}
            </a>
          ))}
        </div>
        <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-2xl font-bold">{s.value}</dt>
              <dd className="mt-1 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      {profile.photo && (
        <img
          src={asset(profile.photo)}
          alt={profile.name}
          className="h-48 w-48 rounded-2xl border border-border object-cover md:h-64 md:w-64"
        />
      )}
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
            <span className="text-sm text-muted">{job.period}</span>
          </div>
          <p className="mt-3 max-w-3xl text-muted">{job.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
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

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <h3 className="mb-3 font-semibold">{s.group}</h3>
            <Tags items={s.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-3xl space-y-4 text-muted sm:text-lg">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-10">
        <h3 className="mb-3 font-semibold">Education</h3>
        {education.map((e) => (
          <p key={e.degree} className="text-muted">
            {e.degree} · {e.school} · {e.period}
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
      <Skills />
      <About />
      <Contact />
    </>
  );
}
