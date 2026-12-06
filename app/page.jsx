import Link from "next/link";
import { asset } from "@/components/Media";
import * as simpleIcons from "simple-icons";
import AutoVideo from "@/components/AutoVideo";
import VoxReelShowcase from "@/components/VoxReelShowcase";
import { profile, experience, projects, skills, about, education } from "@/data/site";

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

function Head({ label, children, center = false, action, big = false }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end gap-4 ${center ? "justify-center text-center" : "justify-between"}`}>
      <div>
        <p className={`label ${big ? "!text-sm" : ""}`}>{label}</p>
        <h2 className={`display mt-3 ${big ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>{children}</h2>
      </div>
      {action}
    </div>
  );
}

function Hero() {
  const { links } = profile;
  return (
    <section className="grid items-center gap-10 py-8 lg:grid-cols-[1.25fr_1fr] lg:gap-x-6 lg:gap-y-8 lg:pt-8 lg:pb-6 xl:grid-cols-[1.5fr_360px_260px] xl:gap-8 2xl:grid-cols-[1.5fr_460px_290px] 2xl:gap-12">
      <div className="rise">
        <p className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
          <span className="live-dot" /> Open to remote roles · Bengaluru, India (IST)
        </p>
        <p className="label">Hello, I'm {firstName}</p>
        <h1 className="display mt-5 text-4xl sm:text-5xl xl:text-[3.4rem] 2xl:text-6xl">
          I train models.
          <br />
          I build agents.
          <br />
          <span className="italic text-accent">I ship AI products.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted xl:max-w-3xl">
          ML engineer who trains models of any kind (LLMs, diffusion, vision, audio), turns them into agents and
          automation workflows, deploys them on AWS, GCP and Azure, and builds the full-stack apps around them.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-md bg-text px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-85">
            View my work ↗
          </a>
          {ready(links.resume) && (
            <a href={asset(links.resume)} target="_blank" rel="noreferrer" className="rounded-md border border-accent px-5 py-3 text-sm font-semibold text-accent transition hover:bg-accent-soft">
              Download resume ↓
            </a>
          )}
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-border px-5 py-3 text-sm font-semibold transition hover:border-accent">
            Connect on LinkedIn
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

      <HeroSummary />

      {/* Photo on a soft circle, with a floating stat card */}
      <div className="rise relative mx-auto aspect-square w-full max-w-[460px] lg:right-10" style={{ "--d": "120ms" }}>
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
          <p className="display text-3xl">{yearsLabel()}</p>
          <p className="mt-1 text-sm text-muted">Years shipping AI</p>
        </div>
        {[
          ["B2B automations", "right-[2%] top-0"],
          ["Research & training", "left-0 top-[8%]"],
          ["Agents & automation", "-right-[6%] top-[30%]"],
          ["Full-stack web dev", "-right-[8%] top-[56%]"],
          ["Deployment & production AI", "bottom-[4%] right-0"],
        ].map(([t, pos]) => (
          <span key={t} className={`absolute ${pos} rounded-full border border-accent/40 bg-bg/90 px-3 py-1 text-xs font-medium text-accent backdrop-blur`}>
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}

// ---- Dates: everything is calculated from the "YYYY-MM" values in data/site.js
const toMonths = (ym) => {
  if (!ym) {
    const d = new Date();
    return d.getFullYear() * 12 + d.getMonth();
  }
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + m - 1;
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (ym) => (ym ? `${MONTHS[Number(ym.split("-")[1]) - 1]} ${ym.split("-")[0]}` : "Present");
const span = (start, end) => {
  const n = toMonths(end) - toMonths(start) + 1;
  const y = Math.floor(n / 12), m = n % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};
const jobStart = (job) => job.roles.map((r) => r.start).sort()[0];
const jobEnd = (job) => (job.roles.some((r) => !r.end) ? undefined : job.roles.map((r) => r.end).sort().at(-1));
// Years since the first role, rounded down to the half year: "3+", "3.5+"
const yearsLabel = () => {
  const first = experience.map(jobStart).sort()[0];
  return `${Math.floor(((toMonths() - toMonths(first) + 1) / 12) * 2) / 2}+`;
};

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Company logo if data/site.js has one, otherwise the first letter
function CompanyMark({ job, className = "" }) {
  return job.logo ? (
    <img src={asset(job.logo)} alt="" className={`shrink-0 rounded-md border border-border bg-white object-contain p-1 ${className}`} />
  ) : (
    <span className={`grid shrink-0 place-items-center rounded-md bg-text font-semibold text-bg ${className}`}>{job.company[0]}</span>
  );
}

// Right-hand hero column: a résumé at a glance
const linkOf = (slug) => projects.find((p) => p.slug === slug)?.links?.[0]?.href;
const personal = [
  { name: "VoxReel", text: "AI video editor, launching soon", cta: "Visit landing page", href: "https://voxreel.github.io/" },
  { name: "News collector agent", text: "picks daily stories for different niches", cta: "Live dashboard", href: "https://rajesh1215.github.io/signal-hub/" },
  { name: "Automated content channels", text: "auto whiteboard-animation videos, published to YouTube, Instagram and Facebook", cta: "Watch", href: "/projects/video-studio/" },
  { name: "3D builder (Plan to Space)", text: "residential 3D visualisation (paused)", cta: "View work", href: "https://rajesh1215.github.io/plan-to-space-portfolio/" },
  { name: "Diffusion models from scratch", text: "UNet vs DiT, trained end to end", cta: "Read report", href: linkOf("diffusion") },
];

function HeroSummary() {
  return (
    <div className="rise lg:order-last lg:col-span-2 xl:col-span-1 xl:justify-self-end xl:w-full" style={{ "--d": "80ms" }}>
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-1">
        <div>
          <p className="label mb-3">Experience</p>
          <ul className="space-y-3">
            {experience.map((job) => (
              <li key={job.company}>
                <a href={`#${slugify(job.company)}`} className="group flex items-start gap-3">
                  <CompanyMark job={job} className="mt-0.5 h-8 w-8 text-sm" />
                  <div>
                    <p className="text-sm font-semibold transition group-hover:text-accent">
                      {job.company} <span className="text-muted transition group-hover:text-accent">↓</span>
                    </p>
                    <p className="text-[13px] text-muted">{job.roles[0].title} · {span(jobStart(job), jobEnd(job))}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-3">Personal projects</p>
          <ul className="space-y-2.5">
            {personal.map((b) => {
              const external = b.href?.startsWith("http");
              return (
                <li key={b.name} className="flex gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <p className="text-[13px] leading-snug text-muted">
                    <span className="text-sm font-semibold text-text">{b.name}</span>: {b.text}.{" "}
                    {b.href && (
                      <a
                        href={external ? b.href : asset(b.href)}
                        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="whitespace-nowrap font-medium text-accent hover:underline"
                      >
                        {b.cta} ↗
                      </a>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
          <a href="#work" className="mt-3 inline-block text-[13px] font-semibold text-accent hover:underline">
            More projects ↓
          </a>
        </div>
      </div>
    </div>
  );
}

// Two slow, opposite-moving rows of skills under the hero.
// [name, Simple Icons key or null, core?]. Core skills are highlighted in gold.
const skillRows = [
  [
    ["PyTorch", "siPytorch", 1], ["LLMs", null, 1], ["LLM fine-tuning", null], ["Diffusion models", null, 1], ["Diffusers", "siHuggingface"],
    ["ComfyUI", null, 1], ["LoRA", null], ["Computer vision", null], ["Audio models", null], ["Whisper", null], ["Segmentation", null],
    ["Hugging Face", "siHuggingface"], ["Weights & Biases", "siWeightsandbiases"], ["RAG", null], ["Evals", null],
    ["Agents", null, 1], ["MCP", null, 1], ["LangGraph", "siLangchain"], ["Claude API", "siClaude"], ["Gemini API", "siGooglegemini"],
    ["OpenAI API", null], ["vLLM", null], ["Ollama", "siOllama"],
  ],
  [
    ["Python", "siPython", 1], ["TypeScript", "siTypescript"], ["FastAPI", "siFastapi"], ["Django", "siDjango"], ["NestJS", "siNestjs"],
    ["Next.js", "siNextdotjs", 1], ["React", "siReact"], ["PostgreSQL", "siPostgresql"], ["Redis", "siRedis"], ["Meilisearch", "siMeilisearch"], ["Docker", "siDocker", 1],
    ["AWS", null, 1], ["GCP", "siGooglecloud"], ["Azure", null], ["Modal", "siModal"], ["n8n", "siN8n"], ["GitHub Actions", "siGithubactions"],
    ["Automation workflows", null],
  ],
];

function SkillStrip() {
  return (
    <section aria-label="Skills" className="marquee-wrap space-y-2.5 overflow-hidden border-y border-border py-4">
      {skillRows.map((row, i) => (
        <div key={i} className={`marquee ${i ? "reverse" : ""}`}>
          {[...row, ...row].map(([t, icon, core], j) => (
            <span
              key={j}
              className={`mx-1.5 flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm ${
                core ? "border-accent/50 bg-accent-soft font-semibold text-accent" : "border-border bg-surface text-muted"
              }`}
            >
              {icon && simpleIcons[icon] && (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                  <path d={simpleIcons[icon].path} />
                </svg>
              )}
              {t}
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

function About() {
  const job = experience[0];
  const paragraphs = about.paragraphs.filter(ready);
  return (
    <section id="about" className="scroll-mt-20 border-b border-border py-16">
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
            Right now I'm an {job.roles[0].title} at {job.company} ({job.companyNote}), where I own GenAI systems end to
            end. On the side I build my own AI products, from a video editor to a news agent, and do content creation on YouTube and Instagram.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="display text-2xl">What I believe</h3>
          <ul className="mt-6 space-y-4">
            {about.beliefs.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="display text-2xl">Journey</h3>
          <ol className="mt-6 border-l border-border">
            {about.journey.map((m) => (
              <li key={m.when + m.what} className="relative pb-5 pl-6 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
                <p className="text-sm font-semibold text-accent">{m.when}</p>
                <p className="mt-0.5 text-[15px] leading-relaxed">
                  {m.what}
                  {m.href && (
                    <a href={m.href} target={m.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="ml-1.5 text-accent hover:underline">
                      ↗
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const helpWith = [
  {
    title: "End-to-end AI products and automation",
    points: [
      "AI products built from scratch to production",
      "Agentic, automated systems and AI agents",
      "Chatbots and assistants",
      "Business and B2B workflow automation",
      "MCP servers, plugins and tool integrations",
      "Any AI integration or enhancement for an existing product",
    ],
  },
  {
    title: "ML research, models and data",
    points: [
      "Research and experiments on new model ideas",
      "Training and fine-tuning models: LLMs, diffusion, vision, audio",
      "Local model integrations with Ollama and vLLM",
      "Data collection, cleaning and analysis",
      "Model optimisation and cost reduction",
    ],
  },
  {
    title: "Full-stack product development",
    points: [
      "Web apps with Next.js and React, APIs in NestJS, Django or FastAPI",
      "Mobile apps with Flutter and Firebase",
      "Databases and search: PostgreSQL, Redis, Meilisearch",
      "Dashboards, admin panels and internal tools",
      "Docker, CI/CD and cloud deploys on AWS and GCP",
    ],
  },
];

function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-border pb-16 pt-10">
      <Head label="What I do" center>
        What I can help you with
      </Head>
      <div className="grid divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {helpWith.map((g, i) => (
          <div key={g.title} className="py-6 lg:px-10 lg:py-2 lg:first:pl-0 lg:last:pr-0">
            <h3 className="display text-2xl">
              <span className="mr-3 text-accent">{String(i + 1).padStart(2, "0")}</span>
              {g.title}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {g.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-[15px]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-border pb-10 pt-8">
      <Head label="Experience">Where I've worked</Head>
      {experience.map((job) => (
        <article key={job.company} id={slugify(job.company)} className="scroll-mt-24 mb-10 grid gap-10 last:mb-0 lg:grid-cols-[300px_1fr]">
          <div className="card h-fit p-6">
            <div className="flex items-start justify-between">
              <CompanyMark job={job} className="h-12 w-12 text-xl" />
              {job.site && (
                <a href={job.site} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent hover:underline">
                  Visit site ↗
                </a>
              )}
            </div>
            <h3 className="display mt-5 text-2xl">{job.company}</h3>
            <p className="text-[15px] text-muted">{job.companyNote}</p>
            <p className="text-sm text-accent">{span(jobStart(job), jobEnd(job))}</p>
            <ol className="mt-4 space-y-3 border-l border-border pl-4">
              {job.roles.map((r) => (
                <li key={r.start}>
                  <p className="font-semibold">{r.title}</p>
                  <p className="text-sm text-muted">
                    {r.type} · {fmt(r.start)} – {fmt(r.end)} · {span(r.start, r.end)}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{job.summary}</p>
          </div>
          <ol className={`grid content-start gap-x-10 ${job.highlights.length > 4 ? "sm:grid-cols-2" : ""}`}>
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

// Featured projects: alternating rows, media on one side and the story on the other.
const showcase = {
  "video-studio": {
    blurb:
      "An automated short-video studio: a script becomes a whiteboard-style animated explainer or a news short, then a publisher posts it to YouTube, Instagram and Facebook on schedule.",
    points: ["Whiteboard animation and news-short generators", "Voice, word-timed captions and scenes from one JSON spec", "Auto-publishing to YouTube, Instagram and Facebook"],
    channels: [
      { label: "Code Quantum on YouTube", href: "https://www.youtube.com/@CodeQuantumn" },
      { label: "Code Quantum on Instagram", href: "https://www.instagram.com/codequantum_insta/" },
      { label: "Capital Kinetics on YouTube", href: "https://www.youtube.com/@CapitalKinetics" },
      { label: "Capital Kinetics on Instagram", href: "https://www.instagram.com/capitalkinetics_insta/" },
    ],
    media: [
      { src: "/assets/whiteboard-why-ai-makes-things-up.mp4", poster: "/assets/whiteboard-why-ai-makes-things-up-cover.png", label: "Whiteboard explainer" },
      { src: "/assets/cq-cloudflare-search-for-agents.mp4", poster: "/assets/cq-cloudflare-search-for-agents-poster.jpg", label: "News short" },
    ],
    portrait: true,
  },
  "signal-hub": {
    blurb:
      "My personal news radar. Twice a day it reads 259 sources on tech, finance, curious ideas, mental and physical health, and soft skills. An AI agent sorts every item, reads the important ones in full and tells me what I should know, so I stay current without scrolling feeds all day.",
    points: [
      "How it works: free GitHub Actions collect, a coding agent analyses, a validation check guards the data, a dashboard shows it",
      "Why it helps: ~5,500 items a week become a short list worth my time, with 67% of noise and duplicates filtered out",
      "Beyond news: the same collect → analyse → dashboard flow works for any live data, like job openings or competitor updates",
    ],
    media: [{ src: "/assets/signal-hub-walkthrough.mp4", poster: "/assets/signal-hub-cover.png", label: "Live dashboard walkthrough" }],
  },
  "plan-to-space": {
    badge: "Paused project · 3D visualisation",
    blurb: "Give it a floor plan, a hand sketch or a photo of a drawing, and it builds a furnished 3D model of the home: an exterior orbit, a roof-off view that shows how the rooms connect, and room-by-room renders in one walkthrough.",
    points: ["Input: a plan, a sketch or an image", "Output: a 3D model, renders and a walkthrough video", "Built for builders, architects and homeowners"],
    input: { src: "/assets/p2s-reference-plan.jpg", label: "2D plan (reference via Pinterest)" },
    media: [{ src: "/assets/p2s-walkthrough.mp4", poster: "/assets/p2s-exterior.webp", label: "3D walkthrough, 67 s" }],
  },
  diffusion: {
    badge: "Trained from scratch · PyTorch",
    blurb:
      "A text-to-image diffusion model I wrote and trained from scratch: give it a colour and a polygon name, like “orange hexagon”, and it draws that shape. It is a head-to-head test of two backbones I built myself, a UNet and a diffusion transformer (DiT).",
    points: [
      "Diffusion code and both models written from scratch in plain PyTorch, no pretrained diffusion model, to learn it end to end",
      "So far the UNet gives better results on this data",
      "The DiT could pull ahead with more and better-labelled data",
    ],
    media: [{ src: "/assets/polygon-dit-denoising.mp4", poster: "/assets/polygon-dit-final-grid.png", label: "DiT denoising, step by step" }],
  },
};

const mediaSrc = (u) => (u.startsWith("http") ? u : asset(u));

function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-border pb-20 pt-10">
      <div className="mb-10">
        <h2 className="display text-4xl sm:text-6xl">Featured projects</h2>
        <p className="mt-3 text-lg text-muted">A selection of my recent work</p>
      </div>
      <div className="[&>*+*]:border-t-2 [&>*+*]:border-dashed [&>*+*]:border-muted/30 [&>*]:py-16 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
        {projects.map((p, i) => {
          const sc = showcase[p.slug] || {};
          const media = sc.media || (p.cover ? [{ src: null, poster: p.cover, label: p.title }] : []);
          const flip = i % 2 === 1;
          if (p.slug === "voxreel")
            return <VoxReelShowcase key={p.slug} num={String(i + 1).padStart(2, "0")} logo={asset("/assets/logo-voxreel.svg")} landing="https://voxreel.github.io/" caseStudy={asset(`/projects/${p.slug}/`)} />;
          return (
            <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`flex items-center justify-center gap-3 ${flip ? "lg:order-2" : ""}`}>
                {sc.input && (
                  <>
                    <figure className="w-2/5 shrink-0">
                      <img src={mediaSrc(sc.input.src)} alt={sc.input.label} className="w-full rounded-xl border border-dashed border-muted/50 bg-surface p-1" />
                      <figcaption className="mt-2 text-center text-xs text-muted">{sc.input.label}</figcaption>
                    </figure>
                    <svg viewBox="0 0 60 24" className="w-12 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M2 12 H54" strokeDasharray="5 4" />
                      <path d="M46 5 L56 12 L46 19" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
                {media.map((m) => (
                  <figure key={m.label} className={sc.portrait ? "w-full max-w-[200px]" : "w-full"}>
                    <div className={`overflow-hidden rounded-2xl border border-border bg-text shadow-[var(--shadow)] ${sc.portrait ? "aspect-[9/16]" : ""}`}>
                      {m.src ? (
                        <AutoVideo src={mediaSrc(m.src)} poster={mediaSrc(m.poster)} label={m.label} className="h-full w-full object-cover" />
                      ) : (
                        <img src={mediaSrc(m.poster)} alt={m.label} className="h-full w-full object-cover" />
                      )}
                    </div>
                    <figcaption className="mt-2 text-center text-xs text-muted">{m.label}</figcaption>
                  </figure>
                ))}
              </div>
              <div className={flip ? "lg:order-1" : ""}>
                <p className="label">{sc.badge || p.tags.slice(0, 3).join(" · ")}</p>
                <h3 className="display mt-3 text-2xl sm:text-3xl"><span className="mr-3 text-accent">{String(i + 1).padStart(2, "0")}</span>{p.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{sc.blurb || p.oneLiner}</p>
                {sc.points && (
                  <ul className="mt-5 space-y-2">
                    {sc.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/projects/${p.slug}/`} className="rounded-md bg-text px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-85">
                    Read the case study
                  </Link>
                  {(sc.channels || []).map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="rounded-md border border-accent px-4 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent-soft">
                      {l.label} ↗
                    </a>
                  ))}
                  {(sc.channels ? [] : p.links || []).slice(0, 1).map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="rounded-md border border-accent px-4 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent-soft">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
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
          {ready(links.resume) && (
            <a href={asset(links.resume)} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg bg-surface px-5 py-4 text-sm font-medium shadow-[var(--shadow)] transition hover:text-accent">
              Resume (PDF) <span className="text-accent">↓</span>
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
      <SkillStrip />
      <Experience />
      <Work />
      <Services />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
