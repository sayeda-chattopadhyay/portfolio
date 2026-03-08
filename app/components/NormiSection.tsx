"use client";

import { motion } from "motion/react";
import { normi } from "@/lib/data";
import SectionHeading from "./Section-heading";
import { FiExternalLink, FiMapPin, FiCalendar } from "react-icons/fi";

const job = normi[0];

export default function NormiSection() {
  return (
    <section className="w-full max-w-4xl mx-auto mb-10">
      <SectionHeading>What I&apos;m Building at Normi</SectionHeading>

      <motion.div
        className="relative rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Accent bar */}
        <div className="absolute top-0 left-0 w-1 h-full bg-[#803363]" />

        <div className="px-8 py-8 sm:px-10 sm:py-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
            <div>
              <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-2xl font-bold text-[#803363] dark:text-white/80 hover:underline"
              >
                {job.company}
                <FiExternalLink className="text-base" />
              </a>
              <p className="mt-1 text-lg font-medium text-gray-700 dark:text-white/70">
                {job.jobTitle}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-sm text-gray-500 dark:text-white/50 sm:text-right">
              <span className="flex items-center gap-1.5 sm:justify-end">
                <FiCalendar className="shrink-0" />
                {job.duration}
              </span>
              <span className="flex items-center gap-1.5 sm:justify-end">
                <FiMapPin className="shrink-0" />
                {job.location}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-base leading-relaxed text-gray-600 dark:text-white/60 mb-6">
            {job.description}
          </p>

          <hr className="border-black/10 dark:border-white/10 mb-6" />

          {/* Responsibilities */}
          <ul className="flex flex-col gap-3 mb-8">
            {job.responsibilities.map((item, i) => (
              <motion.li
                key={i}
                className="flex gap-3 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-white/70"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
              >
                <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-[#803363]" />
                {item}
              </motion.li>
            ))}
          </ul>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {job.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-[0.7rem] uppercase tracking-wider bg-black/85 text-white rounded-md dark:text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
