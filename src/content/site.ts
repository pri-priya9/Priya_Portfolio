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

export type JourneySceneName = "education" | "development" | "management" | "operations" | "editing";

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
  id: string;
  title: string;
  category: string;
  description: string;
  status: string;
  tags: string[];
  live: string;
  code: string;
  video: string;
  thumbnail: string;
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

  intro: {
    heading: "Welcome to my portfolio",
    emoji: "👋",
  },

  hero: {
    greetings: { morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening" },
    headline: ["Hi,", "I'm", "Priya!"],
    rolePrefix: "A",
    role: "Software Developer",
    secondaryRole: "Entrepreneur",
    description:
      "I create modern websites, web applications, and digital solutions while exploring new ideas, building businesses, and turning creative concepts into reality.",
    contactCta: "Contact Me",
    resumeCta: "View My Resume",
    resumeUrl: "https://canva.link/1oxi7329hq09pt4",
    resumeEmbedUrl: "https://www.canva.com/design/DAGhBkmNZNQ/TIYEJgHvShqdrZqymMUU1w/view?embed",
    badges: [
      { label: "Co-Founder · FIXO", tone: "mint" },
      { label: "Founder · Editraa", tone: "lavender" },
    ] satisfies { label: string; tone: Tone }[],
  },

  about: {
    titleStart: "About",
    titleHighlight: "Me",
    greeting: "Nice to meet you!",
    hello: "Hello!",
    /** **bold** and [[highlighted]] words are styled automatically. */
    intro:
      "Hi, I'm **Priya Yadav**, a [[Software Developer]] and [[Entrepreneur]] passionate about technology, creativity, and building meaningful solutions. I enjoy developing digital products, exploring new ideas, and building businesses.",
    education: {
      title: "Education & Journey",
      emoji: "🎓",
      text:
        "I completed my schooling at **Kendriya Vidyalaya** with **Commerce** as my stream. My interest in programming began in 10th grade when I discovered [[Python]]. Since then, I have continued exploring software development and modern technologies. Currently, I'm pursuing a **Bachelor of Computer Applications (BCA) from IGNOU**.",
    },
    development: {
      title: "Skills & Development",
      emoji: "💻",
      text:
        "I specialize in building modern, responsive websites and web applications. My experience includes [[frontend and backend development]], [[UI/UX design]], and creating user-friendly digital experiences.",
      technologiesLabel: "Technologies:",
      technologies: ["React.js", "Next.js", "React Native", "JavaScript", "TypeScript", "Python", "Node.js", "FastAPI", "Tailwind CSS", "Framer Motion", "Git & GitHub"],
    },
    experience: {
      title: "Professional Experience",
      emoji: "💼",
      intro: "I have gained practical experience working on real-world software projects and collaborating with teams.",
      items: [
        { name: "AICTUM", text: "Worked as a Software Developer, contributing to website development and modern frontend experiences." },
        { name: "Princehub", text: "Worked in Software Development and Business Management." },
        { name: "Freelance Work", text: "Building websites and web applications for clients and businesses." },
      ],
    },
    ventures: {
      title: "Business & Entrepreneurship",
      emoji: "🚀",
      items: [
        {
          title: "Fixo – Co-Founder",
          text: "I manage business operations, customer and workforce coordination, daily activities, and business development, contributing to the overall growth of Fixo.",
          icon: "handshake",
          tone: "mint",
        },
        {
          title: "Editraa – Founder",
          text: "My creative video editing venture, providing video editing solutions for businesses, brands, content creators, and individuals.",
          icon: "clapper",
          tone: "lavender",
        },
      ] satisfies { title: string; text: string; icon: IconName; tone: Tone }[],
    },
    vision: {
      title: "My Vision",
      emoji: "✨",
      text:
        "I believe in **continuous learning**, **creativity**, and turning ideas into reality. My goal is to grow as a [[Software Developer and Entrepreneur]] while building impactful digital solutions and successful ventures.",
    },
  },

  journey: {
    title: "My Career Journey",
    subtitle: "A journey of learning, building and growing...",
    roles: [
      {
        org: "Education",
        scene: "education",
        role: "Bachelor of Computer Applications",
        description: "Indira Gandhi National Open University (IGNOU)",
        status: "Ongoing",
        icon: "cap",
        tone: "sky",
      },
      {
        org: "AICTUM",
        scene: "development",
        role: "Software Developer",
        description: "Professional experience in website and frontend development.",
        status: "",
        icon: "laptop",
        tone: "peach",
      },
      {
        org: "PrinceHub",
        scene: "management",
        role: "Software Developer & Business Management",
        description: "Experience in software development and business activities.",
        status: "",
        icon: "code",
        tone: "butter",
      },
      {
        org: "Fixo",
        scene: "operations",
        role: "Co-Founder · Business Operations & Management",
        description: "Managing business operations and development.",
        status: "Current",
        icon: "handshake",
        tone: "mint",
      },
      {
        org: "Editraa",
        scene: "editing",
        role: "Founder · Creative Business",
        description: "Building a video editing venture for brands, businesses and creators.",
        status: "Current",
        icon: "clapper",
        tone: "lavender",
      },
    ] satisfies {
      org: string;
      role: string;
      description: string;
      status: "Ongoing" | "Current" | "";
      scene: JourneySceneName;
      icon: IconName;
      tone: Tone;
    }[],
  },

  fixo: {
    title: "FIXO",
    tagline: "Jab Ghar Bulaye, FIXO Aaye.",
    description:
      "A local home-services venture connecting customers with skilled professionals for repairs, maintenance and everyday home needs.",
    cities: ["Lucknow", "Patna", "Arrah"],
    services: ["Electrical & plumbing", "AC & appliance repair", "Carpentry", "Home cleaning"],
    role: "As Co-Founder, I manage business operations, customer and workforce coordination, daily activities, and business development to support FIXO’s growth.",
    responsibilities: [
      { icon: "briefcase", title: "Business operations", text: "Manage daily activities and workflows to keep service operations organised." },
      { icon: "people", title: "Customer & partner coordination", text: "Coordinate with customers and local service professionals throughout the service process." },
      { icon: "handshake", title: "Partner onboarding", text: "Help local workers join the network and coordinate with the team." },
      { icon: "megaphone", title: "Business development", text: "Work on partnerships, local reach and opportunities for the venture to grow." },
    ] satisfies { icon: IconName; title: string; text: string }[],
    booking: "Customers share their requirement on WhatsApp. The FIXO team confirms the work, coordinates a suitable local professional and follows up through completion.",
    appStatus: "Customer and Partner apps are in development and coming soon.",
    // Official website and company LinkedIn page identify these brand channels.
    links: [
      { platform: "website", label: "Visit website", url: "https://fixoservice.in" },
      { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/fixoservice.in/" },
      { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/fixoservices/" },
      { platform: "whatsapp", label: "WhatsApp", url: "https://wa.me/919162701198" },
    ] satisfies { platform: "website" | "instagram" | "linkedin" | "whatsapp"; label: string; url: string }[],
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
    body: "Have a project in mind? Let's connect and turn your ideas into reality.",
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
      opening: "Opening email...",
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
          "Co-founded a home-services venture connecting customers with local professionals. I manage daily operations, customer and worker coordination, and business development.",
        responsibilities: [
          "Managing daily business operations and workflows",
          "Coordinating customers and service professionals",
          "Supporting partner onboarding and team coordination",
          "Developing partnerships and business growth opportunities",
        ],
        categories: ["Home Services", "Entrepreneurship"],
        skills: ["Business Operations", "Customer Coordination", "Partner Management", "Business Development"],
        period: "Current",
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
        period: "Current",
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
    intro: "Explore my work across AI, web, mobile and automation. Open a project to see the full story.",
    allLabel: "All",
  },
  footer: {
    year: "2026",
    credit: "Priya",
    note: "Handmade with code.",
    backToTop: "Back to top",
  },
} as const;

export type Site = typeof site;
