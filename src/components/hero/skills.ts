export type World = "development" | "creative" | "business";
export type HeroSkill = { id: string; name: string; glyph: string; color: string; description: string };

export const worlds: { id: World; label: string; color: string; skills: HeroSkill[] }[] = [
  { id: "development", label: "Development", color: "#bdd9f4", skills: [
    { id: "react", name: "React.js", glyph: "react", color: "#c8e4f5", description: "Thoughtful interfaces, built with components." },
    { id: "next", name: "Next.js", glyph: "N", color: "#e8e0ef", description: "Modern experiences for the web." },
    { id: "javascript", name: "JavaScript", glyph: "JS", color: "#f9df9e", description: "Turning interactions into experiences." },
    { id: "typescript", name: "TypeScript", glyph: "TS", color: "#c3d8f4", description: "Building with clarity and structure." },
    { id: "python", name: "Python", glyph: "Py", color: "#d4e9c3", description: "Exploring ideas through code." },
    { id: "node", name: "Node.js", glyph: "node", color: "#c5e5d3", description: "Connecting interfaces with the backend." },
    { id: "fastapi", name: "FastAPI", glyph: "bolt", color: "#bce2d6", description: "APIs that bring products together." },
    { id: "web", name: "Web Development", glyph: "code", color: "#e2d1f1", description: "From an idea to a working digital product." },
  ] },
  { id: "creative", label: "Creative", color: "#e0cef2", skills: [
    { id: "design", name: "UI/UX Design", glyph: "design", color: "#d9ccf1", description: "Making digital experiences feel effortless." },
    { id: "animation", name: "Animation", glyph: "spark", color: "#f6ceb7", description: "A little motion. A lot of personality." },
    { id: "thinking", name: "Creative Thinking", glyph: "bulb", color: "#f9e2ad", description: "Finding a fresh angle on every idea." },
    { id: "video", name: "Video Editing", glyph: "video", color: "#f0c4d4", description: "Giving stories rhythm, feeling and purpose." },
    { id: "digital", name: "Digital Creativity", glyph: "palette", color: "#c6e3df", description: "Where design, technology and ideas meet." },
  ] },
  { id: "business", label: "Business", color: "#c8e6d6", skills: [
    { id: "entrepreneurship", name: "Entrepreneurship", glyph: "spark", color: "#f8d2b5", description: "Turning ideas into meaningful ventures." },
    { id: "management", name: "Business Management", glyph: "case", color: "#c6dfeb", description: "Coordinating people, plans and daily operations." },
    { id: "fixo", name: "Fixo", glyph: "F", color: "#c5e6d4", description: "Co-Founder. Connecting homes with local professionals." },
    { id: "editraa", name: "Editraa", glyph: "E", color: "#dfccf1", description: "Founder. Creative video editing for brands and creators." },
    { id: "innovation", name: "Innovation", glyph: "bulb", color: "#f7e0a7", description: "Exploring what an idea could become." },
    { id: "solving", name: "Problem Solving", glyph: "code", color: "#c8dff1", description: "Working through challenges, one step at a time." },
  ] },
];
