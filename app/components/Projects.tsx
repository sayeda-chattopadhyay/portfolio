import React from "react";
import Link from "next/link";
import SectionHeading from "./Section-heading";
import { projectsData } from "@/lib/data";
import Project from "@/app/components/Project";

const Projects = () => {
  return (
    <section id="projects" className="mb-28 scroll-mt-28">
      <SectionHeading>My projects</SectionHeading>
      <div className="flex flex-col gap-8 items-center px-4 py-2">
        {projectsData.map((project, index) => (
          <React.Fragment key={index}>
            <Project {...project} />
          </React.Fragment>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/projects"
          className="border-2 border-[#803363]/80 px-6 py-2 text-[#803363] font-semibold rounded-lg hover:bg-[#803363] hover:text-white transition dark:text-white/80 dark:border-white/60 dark:hover:bg-white dark:hover:text-[#803363]"
        >
          View More
        </Link>
      </div>
    </section>
  );
};

export default Projects;
