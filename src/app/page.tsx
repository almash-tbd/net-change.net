import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Testimonials } from "@/sections/Testimonials";
import { ProcessSection } from "@/sections/ProcessSection";
import { Team } from "@/sections/Team";
import { Blog } from "@/sections/Blog";
import { CTA } from "@/sections/CTA";
import { Stats } from "@/sections/Stats";
import { ClientReveal } from "@/components/ClientReveal";

import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      <main>
        <Hero />
      
      <ClientReveal>
        <div className="relative z-20 -mt-12 md:-mt-24 lg:-mt-32">
          <Stats />
        </div>
      </ClientReveal>

      <ClientReveal delay={0.1}>
        <Services />
      </ClientReveal>
      
      <ClientReveal delay={0.1}>
        <About />
      </ClientReveal>
      
      <ClientReveal delay={0.2}>
        <Projects />
      </ClientReveal>
      
      <ClientReveal delay={0.2}>
        <Testimonials />
      </ClientReveal>
      
      <ClientReveal delay={0.3}>
        <ProcessSection />
      </ClientReveal>
      
      <ClientReveal delay={0.3}>
        <Team />
      </ClientReveal>
      
      <ClientReveal delay={0.4}>
        <Blog />
      </ClientReveal>
      
      <ClientReveal delay={0.5}>
        <CTA />
      </ClientReveal>
    </main>
  </div>
);
}
