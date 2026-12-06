// All the site's content lives in this one file.
// Anything marked TODO still needs your input (a number, a date, an asset).
// Media paths point to files in public/assets/ (e.g. "/assets/voxreel-v1-chat.mp4").
// Leave `media` empty and the site shows a placeholder box instead.

export const profile = {
  name: "Rajesh Kammaluri",
  role: "ML Engineer: I train models, build agents and ship AI products",
  tagline:
    "I build AI products end to end: from training diffusion models to agent systems that ship to real users.",
  location: "India · open to remote",
  photo: "/assets/photo.webp", // background removed, 900px
  links: {
    github: "https://github.com/Rajesh1215",
    linkedin: "https://www.linkedin.com/in/rajaiguy/",
    email: "kammalurirajesh@gmail.com",
    resume: "/assets/resume.pdf",
  },
  stats: [
    { value: "3 yrs", label: "shipping production AI" }, // TODO: confirm
  ],
};

export const experience = [
  {
    company: "Ayna",
    site: "https://www.getayna.com/",
    logo: "/assets/logo-ayna.svg", // icon from getayna.com logo
    companyNote: "AI for fashion brands",
    // Dates as "YYYY-MM"; no end = present. Durations are calculated on the site.
    roles: [
      { title: "ML Engineer", type: "Full-time", start: "2025-05" },
      { title: "ML Engineer", type: "Internship", start: "2024-03", end: "2025-04" },
    ],
    summary:
      "Owned GenAI systems end to end at a fashion-tech startup: image and video generation, product-data pipelines, evaluation, internal tools and agents. Promoted from intern to full-time.",
    highlights: [
      {
        title: "Data pipelines",
        text: "Scraping, cleaning and feature engineering for the product and garment data the models train and run on.",
      },
      {
        title: "3D pipelines for synthetic data",
        text: "Built 3D rendering pipelines that generate training data for garment and try-on models.",
      },
      {
        title: "Virtual try-on models",
        text: "Built and trained try-on models and experimented with different methods, including custom masking and segmentation models.",
      },
      {
        title: "Open-source diffusion workflows",
        text: "Layered image workflows in PyTorch, Hugging Face and ComfyUI for background and person changes: upscaling, masking, IP-Adapter, relighting models and LoRAs.",
      },
      {
        title: "Production generation flows",
        text: "Production-grade flows on the Gemini, OpenAI, Anthropic and ModelArk (Seedance) SDKs: garment, person, pose, background, accessories and styling in; catalogue shoots, flat lays and mannequin shots out.",
      },
      {
        title: "Deployment and cost",
        text: "Dockerised, hosted and maintained the models; cut cost and latency through repeated experiments.",
      },
      {
        title: "Video generation",
        text: "Generation and composition pipelines that turn product images into short marketing videos.",
      },
      {
        title: "B2B workflows for textiles",
        text: "Internal workflows that scale product libraries automatically for B2B textile clients.",
      },
      {
        title: "Search and recommendations",
        text: "Semantic search with Meilisearch and recommendation systems that help clients find products in their libraries.",
      },
      {
        title: "AI quality control",
        text: "An agentic QC system for catalogue shoots, an AI scoring method that judges catalogue quality, and a review-generation system.",
      },
      {
        title: "Product and internal tools",
        text: "Product development, competitor and performance analysis, and the internal B2B tools and agents the team runs on.",
      },
    ],
    stack: ["Python", "PyTorch", "LLM fine-tuning", "Diffusers", "Gemini", "NestJS", "Next.js", "Django", "PostgreSQL", "AWS", "Docker"],
  },
  {
    company: "KONAM Foundation",
    site: "https://konamfoundation.org/",
    logo: "/assets/logo-konam.png", // icon from konamfoundation.org logo
    companyNote: "Hyderabad",
    roles: [{ title: "Project Lead Developer", type: "Internship", start: "2023-07", end: "2024-07" }],
    summary: "Led development on agri-tech projects for farmers. Selected for the KONAM Fellowship.",
    highlights: [
      {
        title: "Field research",
        text: "Ran surveys on agricultural products and evaluated the idea of automatic paddy transplanting machines.",
      },
      {
        title: "RAG farmer chatbot",
        text: "A retrieval-based chatbot that answers farmers' questions, built with Flutter and Firebase.",
      },
      {
        title: "Farmer marketplace app",
        text: "An online app where farmers trade their produce, plus an Uber-style system for booking farm labour.",
      },
      {
        title: "Crop disease detection",
        text: "Models that detect crop diseases from leaf images in the field.",
      },
      {
        title: "Paddy leaf colour detection",
        text: "Detected leaf greenness against the Leaf Colour Chart (LCC) to guide nitrogen use in paddy fields.",
      },
    ],
  },
];

// Main projects: each gets a card on the home page and its own page at /projects/<slug>/
export const projects = [
  {
    slug: "voxreel",
    title: "VoxReel",
    status: "Upcoming SaaS · early access",
    oneLiner: "One-click AI video editing: record yourself talking, as takes, a single video or voice notes, and get back a finished short.",
    tags: ["Agents", "LLM planning", "Video", "TypeScript", "Python"],
    links: [{ label: "Landing page", href: "https://voxreel.github.io/" }],
    cover: "/assets/voxreel-cover.png",
    sections: [
      {
        heading: "The problem",
        text: "Editing a 30-second short takes an hour of cuts, captions, b-roll and pacing. Most creators want the result, not the editing.",
      },
      {
        heading: "v1: a chat agent that edits",
        text: "The first version was a conversational editor. A planner agent reads the transcript and media, then an editor agent applies cuts, captions and overlays through picker tools, and you refine it by chatting.",
      },
      {
        heading: "What I learned",
        text: "Users didn't want to talk to an editor. They wanted a finished video. So v2 removes the chat.",
      },
      {
        heading: "v2: assets in, finished video out",
        text: "Upload the assets and pick a style preset; one planning call produces the whole edit as code, a checker validates it, and the renderer exports a 1080×1920 video with paced cuts, captions and graphics.",
        gallery: [
          { src: "https://voxreel.github.io/media/img-takes-band.mp4", poster: "https://voxreel.github.io/media/img-takes-band.jpg", label: "13 iPhone takes → 0:48 short" },
          { src: "https://voxreel.github.io/media/clip1-chemical-peel-ember.mp4", poster: "https://voxreel.github.io/media/clip1-chemical-peel-ember.jpg", label: "One raw take → edit, 11 dead-air cuts" },
          { src: "https://voxreel.github.io/media/captions-clip2-ai-ideas-premium.mp4", poster: "https://voxreel.github.io/media/captions-clip2-ai-ideas-premium.jpg", label: "Captions only" },
          { src: "https://voxreel.github.io/media/5am-voice-notes-paper.mp4", poster: "https://voxreel.github.io/media/5am-voice-notes-paper.jpg", label: "3 voice notes → video" },
        ],
      },
      {
        heading: "Before and after",
        text: "The raw take on the left went in with no instructions. The planner chose the cuts, titles and pacing on its own.",
        gallery: [
          { src: "https://voxreel.github.io/media/raw-clip1.mp4", poster: "https://voxreel.github.io/media/raw-clip1.jpg", label: "In: raw take, 0:55" },
          { src: "https://voxreel.github.io/media/clip1-chemical-peel-ember.mp4", poster: "https://voxreel.github.io/media/clip1-chemical-peel-ember.jpg", label: "Out: finished short, 0:52" },
        ],
      },
      {
        heading: "What it does today",
        list: [
          "One-click full AI edit from takes, a single video or voice notes",
          "Background noise removal",
          "Filler words, mistakes, retakes and script slips cut",
          "Animated graphics, titles and word-timed captions",
          "Edits styled to current trends, or to plain-English instructions",
        ],
      },
      {
        heading: "Coming next",
        text: "The goal is to cover the whole creator loop, from the idea to the post and back to what the audience said.",
        list: [
          "Agentic editing: an agent that edits like a person, with tools to cut, re-order, add graphics and check its own work, and that you can steer step by step",
          "Ideation: video ideas from your niche, trends and past performance",
          "Asset gathering: finds and prepares b-roll, images, logos and screenshots for each line of the script",
          "AI-generated assets and enhancements: generated visuals, upscaling, colour and audio clean-up",
          "Feedback analysis: reads comments and metrics to learn what your audience wants, and feeds that into the next idea",
          "Podcasts and tutorials: long-form recordings turned into clips, chapters and step-by-step tutorial edits",
          "Automatic publishing: schedules and posts the finished video to YouTube, Instagram and other platforms",
        ],
      },
      {
        heading: "Numbers",
        list: [
          "Renders at 1080×1920, loudness-normalised to −14 LUFS",
          "11 hand-checked example shorts across style presets on the landing page",
        ],
      },
    ],
  },
  {
    slug: "signal-hub",
    title: "Signal Hub",
    status: "Live",
    oneLiner: "My personal news radar: an AI agent reads ~800 items a day on tech, finance, curious ideas, health and soft skills, and tells me what matters.",
    tags: ["AI agents", "GitHub Actions", "Python", "Dashboard"],
    links: [
      { label: "Live dashboard", href: "https://rajesh1215.github.io/signal-hub/" },
      { label: "Code", href: "https://github.com/Rajesh1215/signal-hub" },
      { label: "Run history", href: "https://github.com/Rajesh1215/signal-hub/actions" },
    ],
    cover: "/assets/signal-hub-cover.png",
    video: "/assets/signal-hub-walkthrough.mp4",
    videoLabel: "86-second walkthrough of the live dashboard",
    stats: [
      { value: "259", label: "sources watched" },
      { value: "~5,500", label: "items labelled a week" },
      { value: "67%", label: "filtered out as noise or duplicates" },
      { value: "~8 a day", label: "video-worthy picks" },
    ],
    sections: [
      {
        heading: "The problem",
        text: "I want to stay aware of what matters in tech, finance, curious ideas, mental and physical health, and soft skills, and nobody can read 259 blogs, news sites, YouTube channels and research feeds by hand. The same picks also feed my short-video channels. The pattern is general: point it at job boards or competitor sites and it tracks those instead.",
      },
      {
        heading: "How it works",
        list: [
          "Collect: GitHub Actions pulls every source twice a day (6:30 and 17:30 IST), for free",
          "Analyse: I say “analyze today” to a coding agent (Claude Code or Antigravity). It follows one manual (AGENTS.md): labels every new item per channel as make / study / know / skip, reads the best stories in full, writes summaries and video ideas",
          "Check: a validation script must pass before the agent commits, so bad data never reaches the dashboard",
          "Show: GitHub Pages rebuilds the dashboard with video ideas, the full feed, competitors and source health",
        ],
      },
      {
        heading: "From news to a published video",
        text: "On 1 December Cloudflare explained why post-quantum encryption is still safe, despite viral claims that it had been broken. Signal Hub flagged it as high importance and “make a video”. The next day it was a Code Quantum short on Instagram and YouTube.",
        media: "/assets/cq-post-quantum-encryption-safe.mp4",
        poster: "/assets/cq-post-quantum-encryption-safe-poster.jpg",
        mediaLabel: "Post-quantum encryption is still safe (39 s)",
        vertical: true,
      },
      {
        heading: "Design choices",
        list: [
          "No servers and no database: the git repo stores everything as JSON, and every run is a commit you can inspect",
          "Python standard library only, so the collector never breaks on a dependency",
          "Agent-agnostic: any coding agent that can read AGENTS.md can run it, so switching tools cost nothing when one plan expired",
          "Running daily since 17 Oct 2026, with 159 automated collections so far",
        ],
      },
    ],
  },
  {
    slug: "video-studio",
    shortTitle: "Short-video studio",
    title: "Automated short-video studio",
    status: "Live",
    oneLiner: "From a script to a scheduled post: two generations of AI video pipelines and a publisher that posts on its own.",
    tags: ["Generative video", "Gemini", "TTS", "HyperFrames", "Django", "Automation"],
    links: [
      { label: "Code Quantum on YouTube", href: "https://www.youtube.com/@CodeQuantumn" },
      { label: "Code Quantum on Instagram", href: "https://www.instagram.com/codequantum_insta/" },
      { label: "Capital Kinetics on YouTube", href: "https://www.youtube.com/@CapitalKinetics" },
      { label: "Capital Kinetics on Instagram", href: "https://www.instagram.com/capitalkinetics_insta/" },
      { label: "Latest short (YouTube)", href: "https://youtube.com/shorts/6BzotLSLk0g" },
      { label: "Instagram reel", href: "https://www.instagram.com/reel/Dgbta1bTFPG/" },
    ],
    cover: "/assets/autopublisher-cover.png",
    stats: [
      { value: "64", label: "whiteboard videos (v1)" },
      { value: "100+", label: "Code Quantum videos (v2)" },
      { value: "4", label: "platforms the publisher supports" },
      { value: "1 min", label: "publish loop" },
    ],
    sections: [
      {
        heading: "What it is",
        text: "A faceless video studio behind two channels on YouTube and Instagram: Code Quantum (AI and tech) and Capital Kinetics (personal finance). Signal Hub picks the topics; a pipeline turns a script into a finished 1080×1920 short; the Auto-Publisher schedules it to every platform. I rebuilt the video engine once, after the first style hit its limits.",
      },
      {
        heading: "v1: whiteboard explainers (Jul 2026)",
        list: [
          "Each series is a folder of JSON scripts: 8 panels per video, each with a scene and its narration line",
          "Gemini 3 Pro Image draws all 8 scenes as one 2×4 grid in the series colour, so the style stays consistent",
          "The grid is cut into panels and drawn on screen with a hand-and-pen reveal",
          "Gemini TTS reads the script; ElevenLabs Scribe gives word timings for the captions",
          "The last line runs back into the first, so the short loops",
          "64 videos across 8 series, on AI and on personal finance",
        ],
        gallery: [
          { src: "/assets/whiteboard-why-ai-makes-things-up.mp4", poster: "/assets/whiteboard-why-ai-makes-things-up-cover.png", label: "Why AI makes things up" },
          { src: "/assets/whiteboard-how-money-makes-more-money.mp4", poster: "/assets/whiteboard-how-money-makes-more-money-cover.png", label: "How money quietly makes more money" },
        ],
      },
      {
        heading: "v2: the Code Quantum engine (Oct–Dec 2026)",
        list: [
          "One JSON spec per video: a list of beats, each with the spoken line and a scene type",
          "Gemini TTS with a fixed voice per channel, then Whisper word timings, so each item appears on the exact word that names it",
          "The engine builds a HyperFrames composition (HTML plus one GSAP timeline) from 12 reusable scene templates, with word-by-word captions and sound effects",
          "Rendered headless, loudness-normalised to −14 LUFS",
          "A quality gate before posting: one clear point, a hook in the first 1.5 s, every fact linked to a primary source",
          "~100 template explainers, then hand-directed news shorts built from real screenshots of the source",
        ],
        gallery: [
          { src: "/assets/cq-post-quantum-encryption-safe.mp4", poster: "/assets/cq-post-quantum-encryption-safe-poster.jpg", label: "Post-quantum encryption is still safe" },
          { src: "/assets/cq-cloudflare-search-for-agents.mp4", poster: "/assets/cq-cloudflare-search-for-agents-poster.jpg", label: "Cloudflare Search for Agents" },
          { src: "/assets/cq-indiaai-fellowship-2026.mp4", poster: "/assets/cq-indiaai-fellowship-2026-poster.jpg", label: "IndiaAI Fellowship 2026" },
        ],
      },
      {
        heading: "Auto-Publisher",
        text: "A Django service on a small GCP VM. A post is written once and fans out to a Publication per channel, each with its own schedule, status and metrics. A cron job publishes whatever is due every minute and skips anything too stale to post; another syncs views and likes every 3 hours. YouTube posts through the Data API, Instagram and Facebook Reels through the Meta Graph API, TikTok through Ayrshare. Adding a platform is one class.",
        media: "/assets/autopublisher-walkthrough.mp4",
        poster: "/assets/autopublisher-cover.png",
        mediaLabel: "72-second walkthrough (a local copy with my real videos, publishing switched off)",
      },
      {
        heading: "Results so far",
        list: [
          "A 10-reel Code Quantum queue posted to Instagram by the publisher, one a day at 19:00 IST, ending 23 Oct 2026",
          "Latest news shorts live on Instagram and YouTube Shorts",
          "The Cloudflare short reached 108 YouTube views in its first days, with 62.6% of the video watched on average. The channels are new: the engine is ahead of the audience",
        ],
      },
    ],
  },
  {
    slug: "plan-to-space",
    shortTitle: "Plan to Space (3D)",
    title: "Plan to Space: 3D home visualisation",
    status: "Paused",
    oneLiner: "A 2D floor plan becomes a furnished, explorable 3D house: roof-off layouts, room views and a 67-second walkthrough.",
    tags: ["3D", "Visualisation", "Rendering"],
    links: [{ label: "Landing page", href: "https://rajesh1215.github.io/plan-to-space-portfolio/" }],
    cover: "/assets/p2s-exterior.webp",
    video: "/assets/p2s-walkthrough.mp4",
    sections: [
      {
        heading: "What it is",
        text: "A residential visualisation service for builders, architects and homeowners. I took a two-bedroom reference plan and turned it into a single-storey 3D concept: an exterior orbit, a roof reveal that shows how the rooms connect, and room-by-room views of the living area, bedroom and kitchen.",
      },
      {
        heading: "Status",
        text: "Paused. The concept and landing page are live; I have put client work on hold to focus on VoxReel and my ML work.",
      },
    ],
  },
  {
    slug: "diffusion",
    shortTitle: "Diffusion: UNet vs DiT",
    title: "Diffusion models from scratch: UNet vs DiT",
    status: "",
    oneLiner: "I wrote a text-conditioned latent diffusion model in PyTorch and trained two backbones on it: a UNet and a 50M-parameter diffusion transformer.",
    tags: ["PyTorch", "Diffusion", "DDPM", "Transformers", "Weights & Biases"],
    links: [{ label: "W&B report", href: "https://forge.coreweave.com/wandb/kammalurirajesh1215/dit-polygons-latent/reports/Polygon-diffusion-from-scratch-UNet-vs-DiT--VmlldzoxODQxMDYyOA?accessToken=2ndcw202tbjdb4378n7qjvchih8ocrjqvngvzb0q52be4mj4i401zwbx299efmnb" }],
    cover: "/assets/polygon-cover.jpg",
    video: "/assets/polygon-unet-training.mp4",
    videoLabel: "The UNet learning during training: one sample per logged step",
    stats: [
      { value: "66", label: "prompts (6 colours × 11 shapes)" },
      { value: "50M", label: "DiT parameters" },
      { value: "1,000", label: "DDPM timesteps" },
      { value: "1 T4", label: "GPU (Colab)" },
    ],
    sections: [
      {
        heading: "The task",
        text: "Draw a 128×128 coloured polygon from a two-word prompt such as “orange hexagon”. The task is small on purpose: it is easy to see whether the model got the colour and the shape right, so I could focus on the diffusion code itself instead of on data.",
      },
      {
        heading: "Why I built it",
        text: "To learn diffusion properly by writing it myself, and to test my own UNet against my own diffusion transformer on the same task. I wrote the diffusion code and both models from scratch in PyTorch, with no pretrained diffusion model; the only borrowed part is a pretrained VAE that compresses images so training fits on one free GPU.",
      },
      {
        heading: "What I built",
        list: [
          "The full DDPM training and sampling loop in PyTorch: 1,000 timesteps, linear beta schedule, the model predicts the noise (MSE loss)",
          "Training happens in the 16×16×4 latent space of a pretrained VAE, which makes it cheap enough for one Colab T4",
          "Conditioning: colour and shape are separate learned embeddings, combined with the timestep embedding",
          "Backbone 1: a convolutional UNet (encoder-decoder with skip connections)",
          "Backbone 2: a diffusion transformer (DiT): 18 blocks, width 384, 2×2 patches (64 tokens), adaLN conditioning, 50M parameters",
          "Synthetic 128×128 training images for all 66 colour-shape pairs; every run tracked in Weights & Biases",
        ],
      },
      {
        heading: "The DiT, denoising from pure noise",
        text: "Twelve prompts sampled side by side, from noise to the final image.",
        media: "/assets/polygon-dit-denoising.mp4",
        poster: "/assets/polygon-dit-final-grid.png",
        mediaLabel: "DiT sampling: 300 denoising steps",
      },
      {
        heading: "Training loss",
        text: "Noise-prediction loss for both runs, pulled from Weights & Biases. The x-axis is images seen rather than epochs, because the two runs used different batch sizes (128 for the UNet, 96 for the DiT).",
        chart: "diffusion-loss",
        chartCaption: "Mean training loss per 5,000 images. UNet: 2,952 steps (about 378k images). DiT: 5,500 steps over 500 epochs (about 528k images).",
      },
      {
        heading: "What I found",
        list: [
          "Both models learn the task: the colour and shape asked for usually show up on a clean background",
          "The UNet gave sharper edges and truer colours, on less training (about 378k images seen vs 528k)",
          "The two loss curves track each other closely. Where the UNet stopped (378k images), the DiT's loss was slightly lower (0.024 vs 0.028), yet its samples look worse: training loss alone did not predict image quality here",
          "The DiT's typical errors: colour shifts (blue comes out teal or navy) and soft, blobby edges on many-sided shapes",
          "Likely reason: at this small scale, convolutions give the UNet a built-in bias toward local edges and shapes, which a transformer has to learn from data",
          "The DiT could still pull ahead: transformers tend to scale better with more, and more accurately labelled, data",
          "This is a visual judgement, not a controlled comparison: the runs differ in training length, and I did not compute FID",
        ],
      },
      {
        heading: "Next",
        list: [
          "Train both for the same number of steps with matched parameter counts",
          "Score them with FID plus a small colour/shape classifier on generated samples",
          "Add classifier-free guidance to tighten colour accuracy",
        ],
      },
    ],
  },
];

// Smaller projects: shown as a grid at the bottom of the home page.
export const moreProjects = [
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
    group: "Deep learning",
    items: ["PyTorch", "LLM fine-tuning", "Diffusers", "Stable Diffusion", "LoRA fine-tuning", "Computer vision", "Audio models", "Whisper", "ComfyUI", "Segmentation", "Hugging Face", "Transformers", "NumPy", "OpenCV", "ONNX", "Weights & Biases"],
  },
  {
    group: "Models and APIs",
    items: ["Claude API", "Gemini API", "OpenAI API", "vLLM", "Ollama"],
  },
  {
    group: "Engineering",
    items: ["Python", "TypeScript", "SQL", "REST APIs", "Git", "Linux", "FastAPI", "Django", "NestJS", "Next.js", "React", "Flutter", "Firebase", "Playwright", "Selenium", "PostgreSQL", "Docker", "Redis", "Meilisearch", "AWS", "GCP", "Azure", "Modal", "n8n", "GitHub Actions"],
  },
];

export const about = {
  paragraphs: [
    "I started with web development. When ChatGPT arrived I went all in on machine learning, and I haven't stopped exploring since: every corner I open, from LoRA to diffusion to agents, turns up a new kind of problem AI can solve.",
  ],
  beliefs: [
    "AI will reach AGI and go past it. Every new limit we hit becomes the next problem to solve, so I build for today's limits and expect them to move.",
    "Any work that plain code can't do, the non-deterministic kind, will be done by AI: first in software, then in hardware.",
    "AI already beats people at pattern-heavy, predictable work. Out-of-the-box ideas are still human: they come from connecting things we learned elsewhere, so I keep learning outside my lane.",
    "A neural network can learn almost any mapping. What decides the result is how well the architecture is defined and how clearly the data separates its inputs.",
    "I'm working toward a robotic society, especially in agriculture: machines take the heavy labour, people get four-day weekends and new kinds of work.",
  ],
  journey: [
    { when: "2022", what: "Started with web development. When ChatGPT launched, I switched my focus to machine learning." },
    { when: "2023", what: "First real-world ML project: an AI yoga trainer that checks whether a pose is done correctly, demoed to the NAAC team visiting my college.", href: "https://github.com/Rajesh1215/AI_yoga_trainer_models_mediapipe_tensorflow" },
    { when: "Jul 2023", what: "Project Lead Developer at KONAM Foundation and selected for the fellowship: AI and apps for farmers, built from field visits." },
    { when: "Mar 2024", what: "Joined Ayna as an ML intern and started exploring LoRAs and diffusion for fashion imagery." },
    { when: "May 2025", what: "Graduated (B.Tech, RGUKT) and promoted to full-time ML Engineer at Ayna." },
    { when: "Jul 2026", what: "Shipped my first automated content engine: 64 whiteboard explainer videos.", href: "#work" },
    { when: "Oct 2026", what: "Signal Hub went live, my news agent that runs every day.", href: "#work" },
    { when: "Dec 2026", what: "VoxReel opened for early access: one-click AI video editing.", href: "https://voxreel.github.io/" },
  ],
};

export const education = [
  { degree: "B.Tech, Computer Science", school: "Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley", period: "2021 – 2025", grade: "CGPA 8.6" },
];
