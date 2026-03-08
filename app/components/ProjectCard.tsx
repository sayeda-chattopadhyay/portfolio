"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { projectsData } from "@/lib/data";

type ProjectCardProps = (typeof projectsData)[number];

export default function ProjectCard({
  title,
  about,
  tags,
  imageUrl,
  gitHubUrl,
  liveUrl,
}: ProjectCardProps) {
  return (
    <motion.div
      className="group flex flex-col bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-200 dark:hover:bg-white/20 transition h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          quality={90}
          className="w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="text-xl font-semibold dark:text-white/80">{title}</h3>
        <hr className="h-0.5 w-10 rounded-full bg-black/70 dark:bg-white/80" />
        <p className="text-sm leading-relaxed text-gray-600 dark:text-white/60 flex-1">
          {about}
        </p>

        {/* Tags */}
        <ul className="flex flex-wrap gap-2 mt-1">
          {tags.map((tag, i) => (
            <li
              key={i}
              className="px-2 py-1 text-[0.65rem] uppercase tracking-wider bg-black/85 text-white rounded-md dark:text-white/70"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Links */}
        <div className="flex gap-2 mt-2">
          <a
            href={gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm px-3 py-2 bg-black/90 text-white rounded-lg hover:bg-black transition dark:text-white/70"
          >
            GitHub
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm px-3 py-2 bg-black/90 text-white rounded-lg hover:bg-black transition dark:text-white/70"
          >
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
