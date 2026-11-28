/**
 * All copy and data for the portfolio lives here.
 * Anything starting with "TODO_" is a placeholder that still needs a real value.
 */

export type Tone =
  | "cream"
  | "peach"
  | "coral"
  | "mint"
  | "sage"
  | "butter"
  | "sky"
  | "lavender"
  | "grape"
  | "pink"
  | "white";

export type IconName =
  | "laptop"
  | "mug"
  | "plant"
  | "heart"
  | "star"
  | "envelope"
  | "bulb"
  | "pin"
  | "megaphone"
  | "handshake"
  | "clapper"
  | "phone"
  | "code"
  | "home"
  | "path"
  | "dots"
  | "people"
  | "cap"
  | "server"
  | "database"
  | "layers"
  | "medal"
  | "briefcase";

export type SectionId =
  | "home"
  | "about"
  | "journey"
  | "skills"
  | "experience"
  | "projects"
  | "contact";

export type ExperienceItem = {
  no: string;
  name: string;
  monogram: string;
  logo: string;
  group: "founder" | "industry";
  role: string;
  focus: string;
  description: string;
  responsibilities: string[];
  categories: string[];
  skills: string[];
  period: string;
  icon: IconName;
  tone: Tone;
  /** Show the rich FIXO / Editraa popup instead of the standard one. */
  detail?: "fixo" | "editraa";
};

export type ProjectItem = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  live: string;
  code: string;
  video: string;
  thumbnail: string;
  placeholder: boolean;
  tone: Tone;
};

export const site = {
  name: "Priya Yadav",
  shortName: "PY",
  /** Profile photo (file in /public). */
  photo: "/profile.jpg",
  /** Production domain (used for SEO, sitemap and Open Graph). */
  url: "https://priyainfo.online",
  title: "Priya Yadav · Co-Founder at FIXO · Founder of Editraa",
  description:
    "Priya Yadav grows businesses, ships software and leads a team that edits videos for clients. Co-Founder & Business Development at FIXO, Founder of Editraa.",
  keywords: [
    "Priya Yadav",
    "FIXO",
    "Editraa",
    "business development",
    "software engineer",
    "video editing agency",
    "Lucknow",
    "Patna",
  ],
  email: "priyayadav4400@gmail.com",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",

  socials: {
    linkedin: { label: "LinkedIn", handle: "priyayadav9", url: "https://www.linkedin.com/in/priyayadav9/" },
    instagram: { label: "Instagram", handle: "@editraa.official", url: "https://www.instagram.com/editraa.official/" },
    /** Placeholders: add real links when ready. Shown as "soon" chips until then. */
    extra: [
      { label: "GitHub", url: "TODO_GITHUB_URL" },
      { label: "X / Twitter", url: "TODO_X_URL" },
      { label: "Personal Instagram", url: "TODO_PERSONAL_INSTAGRAM_URL" },
    ],
  },

  nav: [
    { id: "home", label: "Home", icon: "home" },
    { id: "about", label: "About", icon: "heart" },
    { id: "skills", label: "Skills", icon: "code" },
    { id: "experience", label: "Experience", icon: "briefcase" },
    { id: "projects", label: "Projects", icon: "bulb" },
    { id: "contact", label: "Contact", icon: "envelope" },
  ] satisfies { id: SectionId; label: string; icon: IconName }[],

  /** Colour used for the scrollbar trail / page wipe in each section. */
  sectionTones: {
    home: "peach",
    about: "mint",
    journey: "butter",
    skills: "sky",
    experience: "mint",
    projects: "peach",
    contact: "pink",
  } satisfies Record<SectionId, Tone>,

  hero: {
    greetings: { morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening" },
    headline: ["Hi,", "I'm", "Priya!"],
    rolePrefix: "A professional",
    role: "Full Stack Developer",
    description:
      "I craft modern, fully responsive websites and web applications with clean, efficient code and a strong focus on user experience. Dedicated to delivering high-quality, impactful digital solutions.",
    specialties: [
      { label: "Frontend", icon: "code", tone: "sky" },
      { label: "Backend", icon: "server", tone: "butter" },
      { label: "Database", icon: "database", tone: "lavender" },
      { label: "Responsive Design", icon: "phone", tone: "mint" },
    ] satisfies { label: string; icon: IconName; tone: Tone }[],
    stats: [
      { value: 3, suffix: "+", label: "Years Experience", icon: "code", color: "#3E6DB0", tone: "sky" },
      { value: 50, suffix: "+", label: "Projects Completed", icon: "layers", color: "#6E52BE", tone: "lavender" },
      { value: 20, suffix: "+", label: "Happy Clients", icon: "people", color: "#3D8A66", tone: "mint" },
      { value: 10, suffix: "+", label: "Technologies Used", icon: "medal", color: "#B07A12", tone: "butter" },
    ] satisfies { value: number; suffix: string; label: string; icon: IconName; color: string; tone: Tone }[],
    resumeCta: "View Resume",
    /** Add your resume link (e.g. a Google Drive PDF). Until then the button shows "coming soon". */
    resumeUrl: "TODO_RESUME_URL",
    resumeSoon: "Resume coming soon!",
    hireCta: "Hire Me",
    badges: [
      { label: "Co-Founder · FIXO", tone: "mint" },
      { label: "Founder · Editraa", tone: "lavender" },
    ] satisfies { label: string; tone: Tone }[],
  },

  marquee: ["BUSINESS DEVELOPMENT", "SOFTWARE", "VIDEO", "SOCIAL MEDIA"],

  about: {
    titleStart: "About",
    titleHighlight: "Me",
    greeting: "Nice to meet you!",
    hello: "Hello!",
    highlights: [
      { title: "Education", text: "12th Commerce from Kendriya Vidyalaya | Pursuing BCA from IGNOU", icon: "cap", tone: "sky" },
      { title: "Experience", text: "3+ years coding experience | 2 years in web development", icon: "code", tone: "mint" },
      { title: "Approach", text: "Problem solver | Clean code advocate | Continuous learner", icon: "bulb", tone: "butter" },
      { title: "Vision", text: "Combine technical skills with business acumen for impactful solutions", icon: "briefcase", tone: "lavender" },
    ] satisfies { title: string; text: string; icon: IconName; tone: Tone }[],
    /** **bold** and [[highlighted]] words are styled automatically. */
    bio: [
      "Hi, I'm **Priya Yadav**. I completed my schooling at **Kendriya Vidyalaya** up to 12th grade, choosing **Commerce** as my stream. However, my curiosity for coding began much earlier back in 10th grade when I discovered [[Python]].",
      "Over the next two years, I deeply explored Python, building a strong foundation in programming. My passion then shifted toward web development. I taught myself [[HTML]], [[CSS]], [[JavaScript]], and [[React.js]], as well as styling libraries like [[Tailwind CSS]]. Currently, I am expanding my knowledge in back-end development, working with [[Node.js]] and [[TypeScript]], continuously upgrading my skills.",
      "I'm pursuing my Bachelor's degree in Computer Applications (BCA) from **IGNOU** (Indira Gandhi National Open University). Alongside my studies, I actively work as a freelance web developer and contribute to large-scale, real-world projects. Beyond coding, I have a strong interest in business and entrepreneurship, and I'm driven by a mindset to build and grow in that direction.",
    ],
  },

  journey: {
    title: "My journey so far",
    intro: "Tap a card to peek inside.",
    roles: [
      {
        org: "Editraa",
        role: "Founder",
        period: "",
        icon: "clapper",
        tone: "lavender",
        current: true,
        // Priya: review and refine
        bullets: [
          "Started my own video-editing agency.",
          "Lead the team that edits videos for clients.",
          "Work on a freelance basis and through packages.",
        ],
      },
      {
        org: "FIXO",
        role: "Co-Founder · Business Development",
        period: "",
        icon: "handshake",
        tone: "mint",
        current: true,
        // Priya: review and refine
        bullets: [
          "Lead business development for a home-services platform.",
          "Help onboard local partners and grow in new cities.",
          "Live in Lucknow, Arrah and Patna.",
        ],
      },
      {
        org: "PrinceHub",
        role: "Software Engineer",
        period: "",
        icon: "code",
        tone: "sky",
        current: false,
        // Priya: review and refine
        bullets: ["Worked as a software engineer.", "Built web features with modern JavaScript tooling."],
      },
      {
        org: "Aictum",
        role: "Software Developer",
        period: "",
        icon: "laptop",
        tone: "peach",
        current: false,
        // Priya: review and refine
        bullets: ["Worked as a software developer.", "Shipped features as part of the product team."],
      },
      {
        org: "ReactJsOfficial",
        role: "Social Media Manager",
        period: "",
        icon: "megaphone",
        tone: "pink",
        current: false,
        // Priya: review and refine
        bullets: ["Managed social media for a developer community.", "Planned and published content."],
      },
    ] satisfies {
      org: string;
      role: string;
      period: string;
      icon: IconName;
      tone: Tone;
      current: boolean;
      bullets: string[];
    }[],
  },

  fixo: {
    title: "FIXO",
    tagline: "Home services, made friendly.",
    description:
      "FIXO connects customers with trusted local workers for everyday home services. I lead business development as Co-Founder.",
    cities: [
      { name: "Lucknow", x: 22, y: 40 },
      { name: "Arrah", x: 66, y: 62 },
      { name: "Patna", x: 82, y: 50 },
    ],
    stats: [
      { value: 200, suffix: "+", label: "customers (Lucknow)" },
      { value: 100, suffix: "+", label: "partners (Lucknow)" },
      { value: 3, suffix: "", label: "cities live" },
    ],
    bullets: [
      { icon: "handshake", text: "Partner onboarding: bringing local workers onto the platform." },
      { icon: "megaphone", text: "Market expansion: helping FIXO grow city by city." },
      { icon: "pin", text: "Working with operations to keep things running smoothly." },
    ] satisfies { icon: IconName; text: string }[],
  },

  editraa: {
    title: "Editraa",
    tagline: "My video-editing agency",
    description:
      "Editraa is the creative studio I founded. My team edits videos for clients, on a freelance basis or through packages.",
    services: ["Reels", "Short-form edits", "Ad creatives", "YouTube edits"],
    engagements: ["Freelance projects", "Packages"],
    website: { label: "editraa.online", url: "https://editraa.online" },
    instagram: { label: "@editraa.official", url: "https://www.instagram.com/editraa.official/" },
    formats: [
      { title: "Short-form reel", ratio: "9:16", pattern: "waves", tone: "pink" },
      { title: "Ad creative", ratio: "4:5", pattern: "dots", tone: "butter" },
      { title: "YouTube edit", ratio: "16:9", pattern: "stripes", tone: "sky" },
    ] satisfies { title: string; ratio: string; pattern: "waves" | "dots" | "stripes"; tone: Tone }[],
    formatsNote: "Formats we edit (examples of style, not client work).",
  },

  skills: {
    titleStart: "My code",
    titleHighlight: "Stack",
    intro: "Drag to spin. Tap a skill to bring it to the front!",
    /** `short` is the text on the clay badge, `color` is its pastel fill. */
    items: [
      { label: "HTML5", short: "</>", color: "#FFC2A8" },
      { label: "JavaScript", short: "JS", color: "#FFE49E" },
      { label: "React.js", short: "Re", color: "#C2EAF7" },
      { label: "Tailwind CSS", short: "Tw", color: "#BDEBEA" },
      { label: "Redux", short: "Rx", color: "#D3C2F2" },
      { label: "Python", short: "Py", color: "#CFE3B8" },
      { label: "TypeScript", short: "TS", color: "#BFD6F5" },
      { label: "Next.js", short: "N", color: "#ECE4DC" },
      { label: "Node.js", short: "Nd", color: "#BFE5D3" },
      { label: "MongoDB", short: "Mg", color: "#C9EBC1" },
      { label: "Express.js", short: "ex", color: "#F3E9DF" },
      { label: "GitHub", short: "Git", color: "#DCD3F0" },
      { label: "SQL", short: "SQL", color: "#C8DBF7" },
      { label: "Appwrite", short: "Aw", color: "#F9BCC8" },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something great together!",
    body: "Partnerships, product work or a video project. My inbox is open.",
    info: {
      title: "Contact Information",
      emailLabel: "Email",
      phoneLabel: "Phone",
      phone: "+91 7870454198",
      phoneHref: "tel:+917870454198",
      addressLabel: "Address",
      address: "Bihar, Arrah (Bhojpur), India",
    },
    follow: { title: "Follow Me", soon: "Coming soon!" },
    form: {
      title: "Send Me a Message",
      name: { label: "Name", placeholder: "Your Name" },
      email: { label: "Email", placeholder: "Your Email" },
      subject: { label: "Subject", placeholder: "Subject" },
      message: { label: "Message", placeholder: "Your Message" },
      button: "Send Message",
      success: "Thanks! Opening your email app…",
      errorRequired: "Please fill this in",
      errorEmail: "Please enter a valid email",
    },
    copyLabel: "Copy",
    copied: "Email copied!",
  },

  experience: {
    titleStart: "Professional Experience",
    titleHighlight: "& Ventures",
    subtitle:
      "Building digital products, managing business operations, and leading creative ventures through real-world industry experience.",
    groups: [
      { id: "founder", label: "Founder Ventures", note: "Businesses I founded and lead", icon: "star", tone: "peach" },
      { id: "industry", label: "Professional Industry Experience", note: "Companies I have worked with", icon: "briefcase", tone: "sky" },
    ] satisfies { id: "founder" | "industry"; label: string; note: string; icon: IconName; tone: Tone }[],
    viewDetails: "View details",
    hint: "Tap any card to see the full details.",
    labels: {
      role: "Role",
      focus: "Focus area",
      about: "About the role",
      responsibilities: "Key responsibilities",
      categories: "Category",
      skills: "Skills used",
      founder: "Founder Venture",
      industry: "Industry Experience",
      previous: "Previous",
      next: "Next",
    },
    // Priya: review and refine (descriptions, responsibilities and skills are draft wording)
    items: [
      {
        no: "01",
        name: "FIXO",
        monogram: "FX",
        logo: "", // optional: logo image link
        group: "founder",
        role: "Co-Founder",
        focus: "Business Operations & Management",
        description:
          "Co-leading business operations, managing daily workflows, coordinating teams, and overseeing business growth and operational activities.",
        responsibilities: [
          "Co-leading overall business operations",
          "Managing daily workflows",
          "Coordinating teams",
          "Overseeing business growth and operational activities",
        ],
        categories: ["Entrepreneurship", "Business Management"],
        skills: ["Business Operations", "Team Coordination", "Workflow Management", "Business Growth"],
        period: "",
        icon: "handshake",
        tone: "mint",
        detail: "fixo",
      },
      {
        no: "02",
        name: "EDITRAA",
        monogram: "ED",
        logo: "",
        group: "founder",
        role: "Founder",
        focus: "Creative Business & Video Editing",
        description:
          "Founded and manage a creative video editing venture, providing professional video editing services for brands, businesses, creators, and individuals.",
        responsibilities: [
          "Founded and manage the venture",
          "Deliver professional video editing services",
          "Work with brands, businesses, creators and individuals",
        ],
        categories: ["Entrepreneurship", "Creative Services", "Video Editing"],
        skills: ["Video Editing", "Client Management", "Creative Direction", "Business Management"],
        period: "",
        icon: "clapper",
        tone: "lavender",
        detail: "editraa",
      },
      {
        no: "03",
        name: "AICTUM",
        monogram: "AI",
        logo: "",
        group: "industry",
        role: "Software Developer",
        focus: "Web Development & Technical Operations",
        description:
          "Worked on company website development, responsive user interfaces, frontend functionality, and website management using modern web technologies.",
        responsibilities: [
          "Company website development",
          "Building responsive user interfaces",
          "Frontend functionality",
          "Website management",
        ],
        categories: ["Industry Experience", "Software Development"],
        skills: ["Web Development", "Responsive UI", "Frontend", "Website Management"],
        period: "",
        icon: "laptop",
        tone: "sky",
      },
      {
        no: "04",
        name: "PRINCEHUB",
        monogram: "PH",
        logo: "",
        group: "industry",
        role: "Software Developer & Business Management",
        focus: "Technology & Business Operations",
        description:
          "Contributed to software development and website-related activities while also handling business management, coordination, and operational responsibilities.",
        responsibilities: [
          "Software development and website-related activities",
          "Business management",
          "Coordination and operational responsibilities",
        ],
        categories: ["Industry Experience", "Technology", "Business Management"],
        skills: ["Software Development", "Website Management", "Business Coordination", "Operations"],
        period: "",
        icon: "code",
        tone: "butter",
      },
    ] satisfies ExperienceItem[],
  },

  projects: {
    titleStart: "My",
    titleHighlight: "Projects",
    intro: "Swipe, drag or use the arrows to explore. Tap a video project to watch it.",
    allLabel: "All",
    comingSoon: "Coming soon",
    /**
     * HOW TO ADD A PROJECT: copy one item, set placeholder: false and fill in:
     *  - category: any text ("Web App", "Website", "Video Project"…). Filter pills are built from these.
     *  - live / code: links (leave "" to hide the button)
     *  - video: an .mp4 link OR a YouTube link (leave "" if none)
     *  - thumbnail: an image link for the card screen (optional; leave "" for the clay pattern)
     * Placeholder items are only shown while there are no real projects.
     */
    items: [
      { title: "Project 01", category: "Web App", description: "Project details coming soon.", tags: ["React.js", "Node.js"], live: "", code: "", video: "", thumbnail: "", placeholder: true, tone: "peach" },
      { title: "Project 02", category: "Website", description: "Project details coming soon.", tags: ["Next.js", "Tailwind CSS"], live: "", code: "", video: "", thumbnail: "", placeholder: true, tone: "mint" },
      { title: "Project 03", category: "Video Project", description: "Project video coming soon.", tags: ["Video"], live: "", code: "", video: "", thumbnail: "", placeholder: true, tone: "lavender" },
      { title: "Project 04", category: "Web App", description: "Project details coming soon.", tags: ["TypeScript", "MongoDB"], live: "", code: "", video: "", thumbnail: "", placeholder: true, tone: "sky" },
      { title: "Project 05", category: "Website", description: "Project details coming soon.", tags: ["JavaScript", "Appwrite"], live: "", code: "", video: "", thumbnail: "", placeholder: true, tone: "butter" },
    ] as ProjectItem[], // TODO_PROJECTS: replace with real projects
  },
  footer: {
    year: "2026",
    credit: "Priya",
    note: "Handmade with code.",
    backToTop: "Back to top",
  },
} as const;

export type Site = typeof site;
