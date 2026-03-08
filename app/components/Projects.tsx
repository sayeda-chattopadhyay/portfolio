import React from "react";
import SectionHeading from "./Section-heading";
import { projectsData } from "@/lib/data";
import Project from "@/app/components/Project";
import ProjectCard from "@/app/components/ProjectCard";

const Projects = () => {
  const [featured, ...rest] = projectsData;

  return (
    <section className="mb-28">
      <SectionHeading>My projects</SectionHeading>

      {/* Featured project */}
      <div className="flex flex-col items-center px-4 py-2">
        <Project {...featured} />
      </div>

      {/* Grid of remaining projects */}
      <div className="px-4 mt-20">
        <h2 className="text-sm font-semibold text-center mb-10 text-gray-700 dark:text-white/60 tracking-wide uppercase">
          More Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {rest.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
