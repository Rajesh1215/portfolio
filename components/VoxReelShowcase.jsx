"use client";

import AutoVideo from "./AutoVideo";

// Media is served from the VoxReel landing page (voxreel.github.io), which is the source of truth.
const M = "https://voxreel.github.io/media/";

const examples = [
  {
    tab: "13 takes → short",
    inLabel: "13 takes on an iPhone",
    in: { kind: "pile", images: [1, 4, 7, 10, 13].map((n) => `${M}takes/take_${String(n).padStart(2, "0")}.jpg`) },
    from: "1:26",
    to: "0:48",
    told: "“Show the Spotify playlist when I mention it. Keep me on screen at least half the time. Make the ‘less than twenty-four hours’ moment big.”",
    did: ["Takes joined in order, dead ends trimmed", "Spotify shown by its logo and a playlist card"],
    out: "img-takes-band",
  },
  {
    tab: "Raw video → edit",
    inLabel: "1 take at a mic",
    in: { kind: "video", src: `${M}raw-clip1.mp4`, poster: `${M}raw-clip1.jpg` },
    from: "0:55",
    to: "0:52",
    told: "Nothing. The planner chose.",
    did: ["11 stretches of dead air cut", "Titles on the words that matter"],
    out: "clip1-chemical-peel-ember",
  },
  {
    tab: "Captions only",
    inLabel: "1 desk take",
    in: { kind: "video", src: `${M}raw-clip2.mp4`, poster: `${M}raw-clip2.jpg` },
    from: "0:52",
    to: "0:50",
    told: "Captions only: keep the footage, time every word.",
    did: ["Every word timed by ElevenLabs", "Premium caption look"],
    out: "captions-clip2-ai-ideas-premium",
  },
  {
    tab: "Voice notes → video",
    inLabel: "3 voice notes",
    in: { kind: "audio", notes: [["raw-note1_day1.m4a", "0:25"], ["raw-note2_day12.m4a", "0:18"], ["raw-note3_day30.m4a", "0:21"]] },
    from: "1:04",
    to: "1:00",
    told: "Nothing. The planner chose.",
    did: ["A picture or a page for every line", "Notes joined, silences trimmed"],
    out: "5am-voice-notes-paper",
  },
];

function Input({ ex }) {
  const i = ex.in;
  if (i.kind === "pile")
    return (
      <div className="relative h-48 w-32">
        {i.images.map((src, k) => (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute left-0 top-0 w-24 rounded-md border-2 border-surface shadow-md"
            style={{ transform: `translate(${k * 5}px, ${k * 20}px) rotate(${(k % 2 ? 4 : -5) + k}deg)` }}
          />
        ))}
        <span className="absolute -bottom-1 right-0 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-bg">13 takes</span>
      </div>
    );
  if (i.kind === "audio")
    return (
      <div className="w-32 space-y-2">
        {i.notes.map(([f, len]) => (
          <div key={f} className="flex items-center gap-2 rounded-lg border border-border bg-bg px-2 py-2">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[8px] text-bg">▶</span>
            <span className="h-4 flex-1 bg-[repeating-linear-gradient(90deg,var(--muted)_0_2px,transparent_2px_4px)] opacity-50" />
            <span className="font-mono text-[10px] text-muted">{len}</span>
          </div>
        ))}
      </div>
    );
  return (
    <div className="aspect-[9/16] w-28 overflow-hidden rounded-lg border border-dashed border-muted/50">
      <AutoVideo src={i.src} poster={i.poster} label={ex.inLabel} className="h-full w-full object-cover" />
    </div>
  );
}

const Dot = ({ hollow }) => <span className={`mt-2 h-1.5 w-1.5 shrink-0 ${hollow ? "border border-muted" : "bg-accent"}`} />;

export default function VoxReelShowcase({ caseStudy, landing, logo, num }) {
  return (
    <div>
      <div className="grid gap-6 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="label">Upcoming SaaS · early access</p>
          <h3 className="display mt-3 flex items-center gap-4 text-3xl sm:text-5xl">
            <span className="text-accent">{num}</span>
            <img src={logo} alt="" className="h-12 w-12 rounded-xl sm:h-14 sm:w-14" />
            VoxReel
          </h3>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            One-click AI video editing. Record yourself talking, as takes, a single video or voice notes, and get back a finished short.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={landing} target="_blank" rel="noreferrer" className="rounded-md bg-text px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-85">
            Visit landing page ↗
          </a>
          <a href={caseStudy} className="rounded-md border border-border px-5 py-3 text-sm font-semibold transition hover:border-accent">
            Full details
          </a>
        </div>
      </div>

      {/* All four examples, side-scrolling */}
      <div className="marquee-wrap overflow-hidden pb-4">
        <div className="marquee vox-marquee">
        {[...examples, ...examples].map((ex, k) => (
          <article key={k} aria-hidden={k >= examples.length || undefined} className="mr-5 w-[min(560px,85vw)] shrink-0 rounded-2xl border border-border bg-surface p-5">
            <p className="font-mono text-xs font-semibold text-accent">{ex.tab}</p>
            <div className="mt-4 flex items-center gap-3">
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">In · {ex.inLabel}</p>
                <Input ex={ex} />
              </div>
              <div className="flex-1 text-center">
                <p className="text-sm font-semibold">{ex.from} → {ex.to}</p>
                <svg viewBox="0 0 120 30" className="my-1 w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 16 C 30 4, 70 28, 112 15" strokeDasharray="5 5" />
                  <path d="M104 8 L114 15 L105 22" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">Out · the short</p>
                <div className="aspect-[9/16] w-36 overflow-hidden rounded-2xl border-4 border-border bg-black">
                  <AutoVideo src={`${M}${ex.out}.mp4`} poster={`${M}${ex.out}.jpg`} label="Edited short" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">
              <span className="font-semibold text-text">Told: </span>
              {ex.told}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {ex.did.map((d) => (
                <li key={d} className="flex gap-2"><Dot />{d}</li>
              ))}
            </ul>
          </article>
        ))}
        </div>
      </div>

      <div className="grid gap-8 pt-8 md:grid-cols-2">
        <div>
          <p className="label">What it does today</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {["One-click full AI edit", "Background noise removal", "Filler words and mistakes cut", "Retakes and script slips removed", "Animated graphics and titles", "Edits styled to current trends"].map((t) => (
              <li key={t} className="flex gap-2.5"><Dot />{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label !text-muted">Coming next</p>
          <ul className="mt-4 grid gap-2 text-muted sm:grid-cols-2">
            {["Agentic editing", "Ideation", "Asset gathering", "AI analysis of feedback and comments", "Podcasts and tutorials", "AI-generated assets and enhancements", "Automatic publishing"].map((t) => (
              <li key={t} className="flex gap-2.5"><Dot hollow />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
