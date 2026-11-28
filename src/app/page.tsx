import { site } from "@/content/site";
import { Navbar, MobileDock } from "@/components/ui/Chrome";
import { GlobalLayer } from "@/components/motion/GlobalLayer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { ClayRope } from "@/components/clay/ClayRope";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Co-Founder & Business Development, FIXO",
  worksFor: [
    { "@type": "Organization", name: "FIXO" },
    { "@type": "Organization", name: "Editraa", url: site.editraa.website.url },
  ],
  knowsAbout: site.skills.items.map((s) => s.label),
  sameAs: [site.socials.linkedin.url, site.socials.instagram.url, site.editraa.website.url],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only-focusable clay clay--pill tone-butter fixed left-4 top-4 z-[130] px-5 py-3 font-display font-bold">
        Skip to content
      </a>
      <Navbar />
      <MobileDock />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Marquee />
        <About />
        <ClayRope tone="mint" className="clay-rope mx-auto max-w-5xl px-5" />
        <Journey />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <GlobalLayer />
    </>
  );
}
