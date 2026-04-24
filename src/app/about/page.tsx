import React from "react";
import { StandardHero } from "@/components/StandardHero";
import { About } from "@/sections/About";
import { CompanyStory } from "@/sections/CompanyStory";
import { Stats } from "@/sections/Stats";
import { AboutExpertise } from "@/sections/AboutExpertise";
import { Team } from "@/sections/Team";
import { Features } from "@/sections/Features";
import { CTA } from "@/sections/CTA";
import { ClientReveal } from "@/components/ClientReveal";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <StandardHero
        title={<>Engineering the Future of <span className="accent italic">Digital Infrastructure</span></>}
        description="Providing elite software engineering and strategic cloud architecture to drive mission-critical outcomes for global enterprises."
        image="/images/hero/about-hero.png"
        label="Our Engineering Legacy"
        category="Architectural Excellence"
      />

      <ClientReveal>
        <About />
      </ClientReveal>

      <ClientReveal delay={0.1}>
        <CompanyStory />
      </ClientReveal>

      <ClientReveal delay={0.2}>
        <Stats isAboutPage={true} />
      </ClientReveal>

      <ClientReveal delay={0.3}>
        <AboutExpertise />
      </ClientReveal>

      <ClientReveal delay={0.4}>
        <Team isAboutPage={true} />
      </ClientReveal>

      <ClientReveal delay={0.5}>
        <Features isAboutPage={true} />
      </ClientReveal>

      <ClientReveal delay={0.6}>
        <CTA />
      </ClientReveal>
    </main>
  );
}
