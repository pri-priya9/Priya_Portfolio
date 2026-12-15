/** Visitor-facing summaries of the supplied project overview, without new capability claims. */
type Feature = { title: string; description: string };
type ProjectStory = {
  name: string;
  intro: string;
  problem: string;
  audience: string[];
  features: Feature[];
  chapters: string[];
  technologies: string[];
  note?: string;
};

export const projectStories: Record<string, ProjectStory> = {
  interviewllm: {
    name: "InterviewLLM",
    intro: "A desktop companion that connects interview preparation, live transcription and follow-up in one workspace, keeping your documents and conversation context together.",
    problem: "Preparation notes and interview conversations often get disconnected. InterviewLLM keeps them in one reusable record.",
    audience: ["Job seekers", "Interview preparation", "Meeting transcription"],
    features: [
      { title: "Prepare with context", description: "Bring resumes, project documents and practice conversations into a reusable preparation library." },
      { title: "Follow the conversation", description: "Local transcription separates interviewer speech, your responses and AI assistance." },
      { title: "Keep assistance relevant", description: "Preparation notes and the live transcript provide context for AI responses." },
      { title: "Continue after the interview", description: "Reopen the session, review the transcript and draft a follow-up email." },
    ],
    chapters: ["From preparation to follow-up"],
    technologies: ["Electron", "React", "TypeScript", "Node.js", "Rust", "Moonshine", "SQLite", "Tailwind CSS"],
    note: "A branded fork with the original upstream retained for merges.",
  },
  fixo: {
    name: "FIXO",
    intro: "A home-services marketplace connecting customers, skilled workers and operations teams through service requests, live bids and a coordinated booking workflow.",
    problem: "Bring service discovery, worker selection, payment and support into one place instead of scattered calls and messages.",
    audience: ["Home-service customers", "Service professionals", "Operations teams"],
    features: [
      { title: "Request a service your way", description: "Choose a service, share a location and describe the job with text or a voice note." },
      { title: "Compare and confirm", description: "Compare worker bids, choose cash or Razorpay, and complete the job with a PIN." },
      { title: "Support service professionals", description: "Worker onboarding, verification, wallets and withdrawals keep the partner workflow connected." },
      { title: "Manage daily operations", description: "Handle bookings, verification, refunds and support through a dedicated admin dashboard." },
    ],
    chapters: ["A simpler way to book", "One place to run operations"],
    technologies: ["Next.js", "React Native", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Razorpay"],
  },
  "fixowa-bot": {
    name: "FixoWA-Bot",
    intro: "A WhatsApp booking assistant that turns customer enquiries into organised service leads, with a connected dashboard for the FIXO team.",
    problem: "Capture the service, preferred time and customer details through a guided conversation instead of manually collecting every enquiry.",
    audience: ["FIXO customers", "Booking teams", "Service operations"],
    features: [
      { title: "Guide the booking", description: "Collect the service, time slot and customer name in a simple conversational flow." },
      { title: "Understand different requests", description: "Match services through numbered choices, Hinglish keywords or optional AI matching." },
      { title: "Keep leads organised", description: "Register the enquiry and alert the team with the booking details and chat link." },
      { title: "Update without redeploying", description: "Manage services, time slots, messages and conversations from the dashboard." },
    ],
    chapters: ["From message to booking", "Leads that stay organised"],
    technologies: ["Node.js", "TypeScript", "Fastify", "Baileys", "React", "SQLite", "Vite", "Docker"],
  },
  paperx: {
    name: "PaperX",
    intro: "A crypto futures practice platform that combines real market prices with virtual funds, trading tools and a journal for learning from each decision.",
    problem: "Give traders a place to practise leverage, orders and risk management before using real capital.",
    audience: ["New crypto traders", "Futures learners", "Strategy testing"],
    features: [
      { title: "Practise with virtual funds", description: "Start with a $100,000 virtual balance while following real crypto market prices." },
      { title: "Explore trading controls", description: "Use market and limit orders, leverage, take-profit and stop-loss settings." },
      { title: "See the market clearly", description: "Charts, watchlists, order books and positions bring the trading workspace together." },
      { title: "Learn from each trade", description: "Review trade history, keep a journal and explore practice statistics and achievements." },
    ],
    chapters: [],
    technologies: ["React", "TypeScript", "TanStack Start", "Node.js", "MongoDB", "Redis", "Socket.IO", "Tailwind CSS"],
    note: "Paper trading uses virtual funds; it does not place real-money orders.",
  },
  "sewak-ai": {
    name: "Sewak",
    intro: "A self-hosted AI workspace for conversations, agents, research and everyday tasks, with local models and configurable provider routing in one place.",
    problem: "Reduce switching between AI tools while keeping control over your workspace, models and provider setup.",
    audience: ["Individuals and small teams", "Developers", "Local-model users"],
    features: [
      { title: "Research with structure", description: "Run multi-step web research and work with the resulting sources and reports." },
      { title: "Keep work connected", description: "Use documents, email, notes and calendar tools alongside chat and agent workflows." },
      { title: "Run models locally", description: "Discover suitable models, download them and serve them through supported local runtimes." },
      { title: "Continue across providers", description: "Configured fallback routing moves requests to another model when a provider reaches its limit." },
    ],
    chapters: ["Research, write and organise", "Your models, your workspace"],
    technologies: ["Python", "FastAPI", "JavaScript", "HTML & CSS", "SQLite", "ChromaDB", "MCP", "Docker"],
  },
  tradellm: {
    name: "TradeLLM",
    intro: "A trading-analysis workspace combining quantitative checks, AI chart understanding and options planning, with risk and data freshness kept in view.",
    problem: "Turn market data into structured decision support, with checks that block invalid setups or stale inputs.",
    audience: ["Crypto traders", "Indian market traders", "Options analysis"],
    features: [
      { title: "Plan options with context", description: "Explore Indian option chains with expiry, bid/ask and whole-lot risk checks." },
      { title: "Put risk checks first", description: "Validate position size and data freshness before presenting executable trade levels." },
      { title: "Understand a chart", description: "Analyse an uploaded chart and cross-check the AI interpretation against quantitative signals." },
      { title: "Monitor and review", description: "Follow active trade states and revisit analysis through the trade log." },
    ],
    chapters: ["Plan with risk in view", "Understand the chart"],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "SQLite", "Tailwind CSS", "lightweight-charts"],
    note: "In staging. Decision support only; the platform does not place automatic broker orders.",
  },
  "expenses-tracker": {
    name: "ExpensesFlow",
    intro: "A team expense workspace that connects submissions, approvals and reporting, with role-based access and multi-factor authentication.",
    problem: "Replace spreadsheet tracking and chat-based approvals with an organised, auditable workflow for each team.",
    audience: ["Growing teams", "Team managers", "Finance administrators"],
    features: [
      { title: "Submit and approve", description: "Log expenses by category and route them through team-based approval workflows." },
      { title: "Give each role its place", description: "Use invitations, role-based permissions, authenticator apps and passkeys to manage access." },
      { title: "Understand team spending", description: "Explore category breakdowns, spending trends and filtered expense summaries." },
      { title: "Take reports with you", description: "Generate team reports and export them as PDF, Excel or CSV files." },
    ],
    chapters: ["From submission to approval", "A clearer view of spending"],
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Redux Toolkit", "WebAuthn", "Tailwind CSS"],
  },
  pridito: {
    name: "Pridito",
    intro: "An agent-directed video-production system that takes a creative brief through research, storyboarding, asset creation and rendering, with human review along the way.",
    problem: "Connect the many stages of video production while keeping the storyboard, budget and review checkpoints visible.",
    audience: ["Content creators", "Marketing teams", "Educators", "Developers"],
    features: [
      { title: "Start with a story", description: "Turn a brief into research, a script and a scene-by-scene visual plan." },
      { title: "Review before production", description: "Use the living storyboard and approval checkpoints before the final render." },
      { title: "Connect the production stages", description: "Bring visuals, narration, music, captions and rendering into an agent-directed pipeline." },
      { title: "Keep quality and costs visible", description: "Track provider choices and budgets, then run video, audio and subtitle checks." },
    ],
    chapters: ["Plan the story first", "Bring every stage together"],
    technologies: ["Python", "Pydantic", "YAML", "Remotion", "HyperFrames", "FFmpeg", "Node.js", "pytest"],
  },
  connectllm: {
    name: "ConnectLLM",
    intro: "A self-hosted AI gateway that connects applications to multiple model providers through one OpenAI-compatible API, with routing and management in a shared dashboard.",
    problem: "Simplify provider keys, rate limits and failures instead of handling each model integration separately inside every app.",
    audience: ["Developers", "AI-agent users", "Teams using multiple models"],
    features: [
      { title: "Connect through one API", description: "Use a unified key and an OpenAI-compatible endpoint for supported model providers." },
      { title: "Keep requests moving", description: "Apply fallback chains, retries, rate-limit cooldowns and rotation across provider keys." },
      { title: "Manage providers centrally", description: "Configure providers, models and routing priorities from a dedicated dashboard." },
      { title: "See what is happening", description: "Review usage, request logs and provider health, and test requests in the playground." },
    ],
    chapters: [],
    technologies: ["Node.js", "Express", "TypeScript", "React", "SQLite", "Drizzle ORM", "TanStack Query", "Tailwind CSS"],
  },
};
