import React from "react";
import { StandardHero } from "@/components/StandardHero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/data/site-data";
import { CTA } from "@/sections/CTA";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white">

      <StandardHero
        title={<><span className="accent italic">Digital Transformation</span> in Action</>}
        description="A curated portfolio of high-impact engineering projects, from large-scale cloud migrations to advanced intelligence systems."
        image="/images/hero/project-hero.png"
        label="Case Log"
        category="Impact Results"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-[2px] bg-accent" />
                <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                  AI Case Studies
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase leading-tight">
                Incredible <br /> <span className="text-accent">Success Stories</span>
              </h2>
            </div>
            <div className="hidden md:block">
              <button className="btn btn-primary">
                View All Projects
              </button>
            </div>
          </div>

          <ProjectGrid initialProjects={projects} />
        </div>
      </section>

      <CTA />

    </main>
  );
}
