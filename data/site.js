// All the site's content lives in this one file.
// Anything marked TODO still needs your input (a number, a date, an asset).
// Media paths point to files in public/assets/ (e.g. "/assets/voxreel-v1-chat.mp4").
// Leave `media` empty and the site shows a placeholder box instead.

export const profile = {
  name: "Rajesh Kammaluri",
  role: "ML Engineer: GenAI pipelines, agents and diffusion models",
  tagline:
    "I build AI products end to end: from training diffusion models to agent systems that ship to real users.",
  location: "India · open to remote",
  photo: "", // TODO: "/assets/photo.jpg"
  links: {
    github: "https://github.com/Rajesh1215",
    linkedin: "https://www.linkedin.com/in/rajaiguy/",
    email: "", // TODO: the email you want public
    resume: "", // TODO: "/assets/resume.pdf"
  },
  stats: [
    { value: "3 yrs", label: "shipping production AI" }, // TODO: confirm
    { value: "1,000+", label: "commits in company repos" },
    { value: "₹25", label: "measured cost per generated video" },
  ],
};

export const experience = [
  {
    company: "Ayna",
    companyNote: "AI for fashion brands",
    role: "ML Engineer",
    period: "TODO start year – Present",
    summary:
      "Owned GenAI systems end to end at a fashion-tech startup: image and video generation, product-data pipelines, evaluation, internal tools and agents.",
    highlights: [
      {
        title: "Mini Asset Manager",
        text: "Main contributor (~500 commits) to the internal tool that turns raw product photos into marketplace-ready catalogue assets: Next.js front end, Django back end, Gemini image pipelines.",
        metric: "", // TODO: e.g. "N SKUs processed / month"
      },
      {
        title: "Internal chat agents",
        text: "Built chat agents the team uses for internal work: tool-calling over company data and APIs, with an MCP layer so agents can reach company systems safely.",
        metric: "", // TODO: users / tasks automated / hours saved
      },
      {
        title: "Listing extraction and scoring",
        text: "LLM pipelines that read marketplace listings, extract structured attributes and score listing quality, so brands know what to fix first.",
        metric: "", // TODO
      },
      {
        title: "Video generation",
        text: "Generation and composition pipelines that turn product images into short marketing videos.",
        metric: "", // TODO
      },
      {
        title: "Evaluation pipeline",
        text: "Human-in-the-loop evaluation platform (front end + Strapi back end) to rate generated images and compare models and prompts before release.",
        metric: "", // TODO
      },
      {
        title: "Diffusion and virtual try-on training",
        text: "Trained and fine-tuned diffusion models (LoRA, custom masking) for garment and try-on generation.",
        metric: "", // TODO
      },
    ],
    stack: ["Python", "PyTorch", "Diffusers", "Gemini", "NestJS", "Next.js", "Django", "PostgreSQL", "AWS", "Docker"],
  },
];

// Main projects: each gets a card on the home page and its own page at /projects/<slug>/
export const projects = [
  {
    slug: "voxreel",
    title: "VoxReel (Aether)",
    status: "Early access",
    oneLiner: "AI video editor: drop in your clips and voice, get a finished short.",
    tags: ["Agents", "LLM planning", "Video", "TypeScript", "Python"],
    links: [{ label: "Landing page", href: "https://voxreel.github.io/" }],
    cover: "", // TODO: "/assets/voxreel-cover.jpg"
    sections: [
      {
        heading: "The problem",
        text: "Editing a 30-second short takes an hour of cuts, captions, b-roll and pacing. Most creators want the result, not the editing.",
      },
      {
        heading: "v1: a chat agent that edits",
        text: "The first version was a conversational editor. A planner agent reads the transcript and media, then an editor agent applies cuts, captions and overlays through picker tools, and you refine it by chatting.",
        media: "", // TODO: "/assets/voxreel-v1-chat.mp4" (your chatbot recording)
        mediaLabel: "v1 chat agent recording",
      },
      {
        heading: "What I learned",
        text: "Users didn't want to talk to an editor. They wanted a finished video. So v2 removes the chat.",
      },
      {
        heading: "v2: assets in, finished video out",
        text: "Upload the assets and pick a style preset; one planning call produces the whole edit as code, a checker validates it, and the renderer exports a 1080×1920 video with paced cuts, captions and graphics.",
        media: "", // TODO: v2 demo video when ready
        mediaLabel: "v2 demo (coming soon)",
      },
      {
        heading: "Numbers",
        list: [
          "₹25 per generated video, measured (down from ₹33 with a two-call flow); target ₹10–20",
          "Renders at 1080×1920, loudness-normalised to −14 LUFS",
          "11 hand-checked example shorts across style presets on the landing page",
        ],
      },
    ],
  },
  {
    slug: "diffusion",
    title: "Diffusion model and synthetic image generation",
    status: "",
    oneLiner: "Fine-tuned Stable Diffusion with LoRA, plus a custom masking model.", // TODO: add the polygon-style model details
    tags: ["PyTorch", "Diffusers", "LoRA", "Computer vision"],
    links: [],
    cover: "", // TODO: image grid
    sections: [
      {
        heading: "What I built",
        list: [
          "Fine-tuned Stable Diffusion with custom LoRA weights on synthetic object datasets",
          "Automated data-synthesis pipeline for conditioned images with consistent attributes",
          "Custom segmentation and masking network for background replacement, tested on occlusions and edge artifacts",
          "Lower inference latency by tuning sampling schedules and precision",
        ],
      },
      {
        heading: "Results",
        text: "TODO: dataset size, training setup, before/after grid and how you evaluated it.",
        media: "",
        mediaLabel: "before / after image grid",
      },
    ],
  },
  {
    slug: "signal-hub",
    title: "Signal Hub",
    status: "Live",
    oneLiner: "Agent-run news radar for four content channels, with a live dashboard.",
    tags: ["Agents", "GitHub Actions", "Python", "Dashboard"],
    links: [
      { label: "Dashboard", href: "https://rajesh1215.github.io/signal-hub/" },
      { label: "Code", href: "https://github.com/Rajesh1215/signal-hub" },
    ],
    cover: "",
    sections: [
      {
        heading: "How it works",
        list: [
          "GitHub Actions collect news from every source twice a day, for free",
          "Say “analyze today” to any coding agent (Claude Code, Antigravity): it fetches, labels every item per niche, reads the best ones and writes summaries",
          "The dashboard shows what to make next, the feed, competitors and source health",
          "A weekly review scores every source against the week's biggest stories and proposes changes",
        ],
      },
      {
        heading: "Why it's interesting",
        text: "The whole app is operated by agents through one manual (AGENTS.md) that Claude, Gemini and other harnesses all read, with no back end to run.",
      },
    ],
  },
  {
    slug: "content-automation",
    title: "Automated content pipeline",
    status: "",
    oneLiner: "Hands-off publishing to YouTube and Instagram for four channels.",
    tags: ["Automation", "YouTube API", "Instagram API", "Python"],
    links: [],
    cover: "",
    sections: [
      {
        heading: "What it does",
        list: [
          "Generates, schedules and publishes posts across four channels with zero manual steps",
          "Handles platform rate limits and retries, with reliability checks before anything goes live",
        ],
      },
      { heading: "Numbers", text: "TODO: posts per week, channels, time saved." },
    ],
  },
];

// Smaller projects: shown as a grid at the bottom of the home page.
export const moreProjects = [
  {
    title: "Plan to Space",
    text: "Residential 3D visualisation: concept renders and walkthroughs.",
    href: "https://rajesh1215.github.io/plan-to-space-portfolio/",
    year: "2026",
  },
  {
    title: "Job tracker",
    text: "Personal job-search tracker: automated collection, AI scoring and review workflow.",
    href: "",
    year: "2026",
  },
  {
    title: "Medical chatbot",
    text: "RAG chatbot over medical documents with Llama.",
    href: "https://github.com/Rajesh1215/Medical_chatbot_Llama",
    year: "2024",
  },
  {
    title: "AI yoga trainer",
    text: "Pose detection and correction with MediaPipe and TensorFlow.",
    href: "https://github.com/Rajesh1215/AI_yoga_trainer_models_mediapipe_tensorflow",
    year: "2023",
  },
  {
    title: "Supermarket automation",
    text: "Sales, orders and staff management software.",
    href: "https://github.com/Rajesh1215/Supermarket_automation_sofware",
    year: "2023",
  },
  {
    title: "AgriCrew",
    text: "Flutter app for farmer surveys.",
    href: "https://github.com/Rajesh1215/AGriCrew_Farmersurvey_app_Flutter",
    year: "2023",
  },
];

export const skills = [
  {
    group: "GenAI and agents",
    items: ["Agent loops and tool use", "MCP", "LangGraph", "RAG", "Prompt engineering", "Evals", "Human-in-the-loop"],
  },
  {
    group: "ML and deep learning",
    items: ["PyTorch", "Diffusers", "Stable Diffusion", "LoRA fine-tuning", "Computer vision", "Segmentation"],
  },
  {
    group: "Models and APIs",
    items: ["Claude API", "Gemini API", "OpenAI API", "vLLM", "Ollama"],
  },
  {
    group: "Engineering",
    items: ["Python", "TypeScript", "FastAPI", "Django", "NestJS", "Next.js", "PostgreSQL", "Docker", "AWS", "GCP", "GitHub Actions"],
  },
];

export const about = {
  paragraphs: [
    "I like building the whole thing: the model, the pipeline around it and the product people actually use.",
    "TODO: your journey: how you got into ML, what you enjoyed most at Ayna, what you want to build next.",
  ],
};

export const education = [
  { degree: "B.Tech, Computer Science", school: "TODO: college", period: "TODO" },
];
