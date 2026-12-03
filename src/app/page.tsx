import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Contact, Education, Experience, Footer, Projects, Research, Skills } from "@/components/Sections";
import { Chatbot } from "@/components/Chatbot";
import { CursorSpotlight, ScrollProgress, VoiceIntro } from "@/components/Effects";
import { profile } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Amritsar", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedin],
  alumniOf: ["IIIT Dharwad", "Global Group of Institutes", "Indian Institute of Technology Ropar"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollProgress />
      <CursorSpotlight />
      <Nav />
      <main>
        <Hero />
        <About />
        <Research />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <VoiceIntro />
    </>
  );
}
