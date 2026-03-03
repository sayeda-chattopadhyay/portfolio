"use client";

import Image from "next/image";
import ProfileImage from "@/public/sayedaPicture.jpeg";
import { motion } from "motion/react";

const Introduction = () => {
  return (
    <motion.section
      id="home"
      className="mb-28 sm:mb-0 scroll-mt-400"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <div className="px-8 py-4 shadow-sm w-full max-w-400 flex flex-col gap-14 my-12 items-center sm:flex-row sm:justify-between sm:gap-40 sm:mt-20">
        {/* text */}
        <div className="flex flex-col gap-4 items-center sm:items-start">
          <div>
            <h3 className="text-xl font-bold mb-2">
              <span>Hi</span> ! I am{" "}
              <span className="text-xl sm:text-3xl text-[#803363] dark:text-[#F9F1F5]">
                Sayeda
              </span>
            </h3>
            <h1 className="text-lg sm:text-4xl font-semibold mb-4 text-[#803363] dark:text-[#F9F1F5]">
              Fullstack Developer, Frontend Specialist
            </h1>
            <p className="text-base sm:text-lg max-w-xl">
              I&apos;m a curious and passionate fullstack developer with a
              strong eye for UX and a love for frontend. I care about the
              details that make an interface feel right, and I bring that same
              care to the people I work with. I&apos;m collaborative, always
              learning, and at my best in teams where knowledge is shared freely
              and growth is part of the culture. I don&apos;t just want to write
              good code, I want to do meaningful work and be someone my team can
              count on.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <motion.div
              className="px-4 py-2 sm:px-5 sm:py-3 mt-8  bg-[#803363] text-white rounded-lg dark:border-[#803363] dark:bg-white/80 dark:text-gray-900"
              whileHover={{
                scale: 1.1,
                textShadow: "0px 0px 8px rgb(255,255,255)",
                boxShadow: "0px 0px 8px rgb(255,255,255)",
              }}
            >
              <motion.a href="#projects" className="uppercase">
                See my works
              </motion.a>
            </motion.div>
            <motion.div
              className="px-4 py-2 sm:px-5 sm:py-3 mt-8  bg-[#803363] text-white rounded-lg dark:border-[#803363] dark:bg-white/80 dark:text-gray-900"
              whileHover={{
                scale: 1.1,
                textShadow: "0px 0px 8px rgb(255,255,255)",
                boxShadow: "0px 0px 8px rgb(255,255,255)",
              }}
            >
              <motion.a href="/about" className="uppercase">
                About me
              </motion.a>
            </motion.div>
          </div>
        </div>
        {/* image */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 2.0 }}
        > */}
        <Image
          src={ProfileImage}
          alt="profile Image"
          quality={95}
          priority={true}
          className="rounded-lg object-cover "
        />
        {/* </motion.div> */}
      </div>
    </motion.section>
  );
};

export default Introduction;
