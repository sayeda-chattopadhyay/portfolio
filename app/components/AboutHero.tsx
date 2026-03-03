"use client";

import Image from "next/image";
import { motion } from "motion/react";
import sayedaPicture from "@/public/sayedaPicture.jpeg";

const AboutHero = () => {
  return (
    <motion.div
      className="flex flex-col sm:flex-row items-center sm:items-stretch gap-8 mb-16"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Image */}
      <div className="shrink-0 w-48 sm:w-64">
        <div className="w-full h-48 sm:h-full rounded-2xl overflow-hidden border-2 border-[#803363]/20 dark:border-[#d4a0c0]/20 shadow-md">
          <Image
            src={sayedaPicture}
            alt="Sayeda Chattopadhyay"
            className="w-full h-full object-cover object-top"
            width={192}
            height={192}
          />
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-3 text-center sm:text-left">
        <h2 className="text-2xl font-bold dark:text-white/90">
          Hi, Welcome to my little corner of the internet.
        </h2>
        <p className="text-gray-700 dark:text-white/70 leading-relaxed">
          I would like to share a bit about myself, not just as a developer but
          as a person. I believe that the story behind the code is just as
          important as the code itself. I didn&apos;t take a straight path here,
          and I&apos;m proud of that. From banking in India to building for the
          web in Norway, every chapter has shaped who I am and how I connect
          with people. I care deeply about the human side of technology — the
          feelings it evokes, the problems it solves, and the people it serves.
          I hope that as you explore my work, you can see not just what I build,
          but why I build it. I&apos;m not just a developer, I&apos;m someone
          who cares about making things that matter, and I hope that shines
          through in everything I do.
        </p>
      </div>
    </motion.div>
  );
};

export default AboutHero;
