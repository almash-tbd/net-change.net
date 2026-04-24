"use client";
import React, { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { Project } from "@/data/site-data";

interface ProjectGridProps {
  initialProjects: Project[];
}

export const ProjectGrid = ({ initialProjects }: ProjectGridProps) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, initialProjects.length));
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {initialProjects.slice(0, visibleCount).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {visibleCount < initialProjects.length && (
        <div className="mt-20 text-center">
          <button
            onClick={handleLoadMore}
            className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95 cursor-pointer"
          >
            Load More Projects
          </button>
        </div>
      )}
    </>
  );
};
