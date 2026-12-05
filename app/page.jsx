import Link from "next/link";
import { asset } from "@/components/Media";
import { profile, experience, projects, moreProjects, skills, about, education } from "@/data/site";

// Hides placeholder values that still say TODO, so they never show on the live site.
const ready = (v) => (v && !String(v).startsWith("TODO") ? v : "");

const firstName = profile.name.split(" ")[0];
const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");

const brand = {
  GitHub:
    "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z",
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
};

function BrandIcon({ name, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={brand[name]} />
    </svg>
  );
}

// Simple line icons for the "What I do" cards
const line = {
  pipeline: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <path d="M10 6.5h4a3 3 0 0 1 3 3V14" />
    </>
  ),
  agent: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 4v4M9 14h.01M15 14h.01M2 13v3M22 13v3" />
    </>
  ),
  diffusion: (
    <>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  code: (
    <>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
};

function LineIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {line[name]}
    </svg>
  );
}

const services = [
  {
    icon: "diffusion",
    title: "Model training",
    text: "LLMs, diffusion, vision and audio models: fine-tuning or training from scratch, with evals to prove it worked.",
  },
  {
    icon: "agent",
    title: "Agents and automation",
    text: "Tool-calling agents, MCP layers and automation workflows that run real business processes.",
  },
  {
    icon: "pipeline",
    title: "Deploy and maintain",
    text: "Production GenAI pipelines on AWS, GCP and Azure, monitored and kept running after launch.",
  },
  {
    icon: "code",
    title: "Full-stack products",
    text: "Front end, back end and data: Next.js, NestJS, Django, PostgreSQL, Redis.",
  },
];

function Head({ label, children, center = false, action }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end gap-4 ${center ? "justify-center text-center" : "justify-between"}`}>
      <div>
        <p className="label">{label}</p>
        <h2 className="display mt-3 text-3xl sm:text-4xl">{children}</h2>
      </div>
      {action}
    </div>
  );
}

function Hero() {
  const { links } = profile;
  const [years] = profile.stats;
  return (
    <section className="grid items-center gap-10 border-b border-border py-14 lg:grid-cols-[1.1fr_1fr] lg:py-16">
      <div className="rise">
        <p className="label">Hello, I'm {firstName}</p>
        <h1 className="display mt-5 text-4xl sm:text-5xl xl:text-6xl">
          I train models.
          <br />
          I build agents.
          <br />
          <span className="italic text-accent">I ship AI products.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
          ML engineer who trains models of any kind (LLMs, diffusion, vision, audio), turns them into agents and
          automation workflows, deploys them on AWS, GCP and Azure, and builds the full-stack apps around them.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-md bg-text px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-85">
            View my work ↗
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-accent px-5 py-3 text-sm font-semibold text-accent transition hover:bg-accent-soft"
          >
            {ready(links.resume) ? "Download CV" : "Connect on LinkedIn"}
          </a>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Let's connect</span>
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted transition hover:border-accent hover:text-accent"
          >
            <BrandIcon name="GitHub" />
          </a>
          {ready(links.email) && (
            <a
              href={`mailto:${links.email}`}
              aria-label="Email"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted transition hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Photo on a soft circle, with a floating stat card */}
      <div className="rise relative mx-auto aspect-square w-full max-w-[460px]" style={{ "--d": "120ms" }}>
        <div className="absolute inset-[6%] rounded-full bg-accent-soft" />
        <div className="absolute inset-[6%] rounded-full border border-accent/30" style={{ transform: "translate(14px, 10px)" }} />
        {ready(profile.photo) ? (
          // Cut-out portrait: the bottom follows the circle, the head rises above it
          <div
            className="absolute bottom-[6%] left-[6%] right-[6%] top-[-8%] overflow-hidden"
            style={{ borderRadius: "0 0 50% 50% / 0 0 43.1% 43.1%" }}
          >
            <img
              src={asset(profile.photo)}
              alt={profile.name}
              width={900}
              height={900}
              className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2"
            />
          </div>
        ) : (
          <div aria-hidden="true" className="absolute inset-[6%] grid place-items-center rounded-full">
            <span className="display text-[10rem] text-accent">{initials}</span>
          </div>
        )}
        <div className="absolute bottom-[14%] left-0 rounded-xl border border-border bg-surface px-5 py-4 shadow-[var(--shadow)]">
          <p className="display text-3xl">{years.value.replace(" yrs", "+")}</p>
          <p className="mt-1 text-sm text-muted">Years shipping AI</p>
        </div>
        <div className="absolute -right-[4%] top-[18%] rounded-xl border border-border bg-surface px-4 py-3 shadow-[var(--shadow)]">
          <p className="flex items-center gap-2 text-xs font-medium">
            <span className="live-dot" /> Open to remote roles
          </p>
        </div>
      </div>
    </section>
  );
}

// Strip of places I've worked, right under the hero
function Companies() {
  return (
    <section className="flex flex-wrap items-center gap-x-10 gap-y-4 border-b border-border py-8">
      <p className="label">Where I've worked</p>
      {experience.map((job) => (
        <div key={job.company} className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-text text-lg font-semibold text-bg">{job.company[0]}</span>
          <div>
            <p className="font-semibold leading-tight">{job.company}</p>
            <p className="text-sm text-muted">{job.role} · {job.companyNote}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function About() {
  const job = experience[0];
  const paragraphs = about.paragraphs.filter(ready);
  const stats = [
    ...profile.stats,
    { value: "~800", label: "news items my agent reads a day" },
  ];
  return (
    <section id="about" className="scroll-mt-20 border-b border-border py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="label">About me</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">
            Building AI that people <span className="italic text-accent">actually use.</span>
          </h2>
        </div>
        <div>
          {paragraphs.map((p) => (
            <p key={p} className="text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Right now I'm an {job.role} at {job.company} ({job.companyNote}), where I own GenAI systems end to
            end. On the side I build my own AI products, from a video editor to a news agent.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface p-5">
                <dt className="display text-3xl">{s.value}</dt>
                <dd className="mt-1 text-sm leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-border py-20">
      <Head label="What I do" center>
        What I can help you with
      </Head>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div key={s.title} className="card card-hover p-6">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-soft text-accent">
              <LineIcon name={s.icon} />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-border py-20">
      <Head label="Experience">Where I've worked</Head>
      {experience.map((job) => (
        <article key={job.company} className="grid gap-10 lg:grid-cols-[300px_1fr]">
          <div className="card h-fit p-6">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-text font-serif text-2xl text-bg">
              {job.company[0]}
            </span>
            <h3 className="display mt-5 text-2xl">{job.company}</h3>
            <p className="text-[15px] text-muted">{job.companyNote}</p>
            <p className="mt-4 font-semibold">{job.role}</p>
            <p className="text-sm text-accent">{ready(job.period) || "Present"}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{job.summary}</p>
          </div>
          <ol className="grid content-start gap-x-10 sm:grid-cols-2">
            {job.highlights.map((h, i) => (
              <li key={h.title} className="flex gap-4 border-b border-border py-5">
                <span className="display w-8 shrink-0 text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4 className="font-semibold">{h.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{h.text}</p>
                  {ready(h.metric) && <p className="mt-1 text-sm font-medium text-accent">{h.metric}</p>}
                </div>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-border py-20">
      <Head label="Featured projects">A selection of my recent work</Head>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}/`} className="card card-hover group overflow-hidden">
            <div className="overflow-hidden border-b border-border bg-accent-soft">
              {p.cover ? (
                <img
                  src={asset(p.cover)}
                  alt={`${p.title} preview`}
                  className="aspect-[4/3] w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="grid aspect-[4/3] w-full place-items-center bg-text">
                  <span className="display text-4xl text-bg">{p.title.split(" ")[0]}</span>
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold leading-snug">{p.shortTitle || p.title}</h3>
                <span className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">↗</span>
              </div>
              <p className="mt-1 text-sm text-accent">{p.tags.slice(0, 2).join(" · ")}</p>
              <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{p.oneLiner}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <p className="label">Also built</p>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((p) => {
            const body = (
              <>
                <span className="font-medium">{p.title}</span>
                <span className="text-xs text-muted">
                  {p.year} {p.href && "↗"}
                </span>
              </>
            );
            return (
              <li key={p.title} className="border-b border-border">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="flex justify-between gap-4 py-3 transition hover:text-accent">
                    {body}
                  </a>
                ) : (
                  <div className="flex justify-between gap-4 py-3">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  const edu = education.map((e) => [e.degree, e.school, e.period].filter(ready).join(" · ")).filter(Boolean);
  return (
    <section id="skills" className="scroll-mt-20 border-b border-border py-20">
      <Head label="Skills & tools" center>
        Technologies I work with
      </Head>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => (
          <div key={s.group} className="card p-6">
            <h3 className="text-sm font-semibold">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((t) => (
                <li key={t} className="rounded-md bg-accent-soft px-2.5 py-1 text-sm text-text">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {edu.length > 0 && <p className="mt-8 text-center text-sm text-muted">Education: {edu.join(" · ")}</p>}
    </section>
  );
}

function Contact() {
  const { links } = profile;
  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="grid items-center gap-8 rounded-2xl border border-border bg-accent-soft p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="label">Get in touch</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">
            Have a role or project in mind? <span className="italic text-accent">I'd love to hear about it.</span>
          </h2>
        </div>
        <div className="space-y-3">
          {ready(links.email) && (
            <a href={`mailto:${links.email}`} className="flex items-center justify-between rounded-lg bg-surface px-5 py-4 text-sm font-medium shadow-[var(--shadow)]">
              {links.email} <span className="text-accent">↗</span>
            </a>
          )}
          {["LinkedIn", "GitHub"].map((n) => (
            <a
              key={n}
              href={links[n.toLowerCase()]}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-lg bg-surface px-5 py-4 text-sm font-medium shadow-[var(--shadow)] transition hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <BrandIcon name={n} /> {n}
              </span>
              <span className="text-accent">↗</span>
            </a>
          ))}
          <p className="flex items-center gap-2 px-1 pt-1 text-sm text-muted">
            <span className="live-dot" /> {profile.location}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Companies />
      <Services />
      <Experience />
      <Work />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
