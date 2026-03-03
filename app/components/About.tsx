"use client";
//import SectionHeading from "@/components/section-heading";
import AboutHero from "@/app/components/AboutHero";
import JourneyMap from "@/app/components/JourneyMap";
import { processSteps, beyondCode } from "@/lib/data";
import { motion } from "motion/react";
import { HiDownload } from "react-icons/hi";
import {
  FaPaintBrush,
  FaBook,
  FaCut,
  FaLanguage,
  FaRobot,
} from "react-icons/fa";
import { GiCakeSlice, GiShuttlecock } from "react-icons/gi";

const animationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

const iconMap: Record<string, React.ReactNode> = {
  palette: <FaPaintBrush className="text-2xl" />,
  cake: <GiCakeSlice className="text-2xl" />,
  book: <FaBook className="text-2xl" />,
  scissors: <FaCut className="text-2xl" />,
  language: <FaLanguage className="text-2xl" />,
  badminton: <GiShuttlecock className="text-2xl" />,
  robot: <FaRobot className="text-2xl" />,
};

const About = () => {
  return (
    <section className="mb-20 max-w-208 mx-auto sm:mt-20 sm:mb-40 scroll-mt-28 px-4 py-2">
      {/* <SectionHeading>About me</SectionHeading> */}

      {/* Hero */}
      <div className="mb-24">
        <AboutHero />
      </div>

      <hr className="border-t border-black/6 dark:border-white/10 mb-24" />

      {/* Visual Journey Map */}
      <div className="mb-24">
        <JourneyMap />
      </div>

      <hr className="border-t border-black/6 dark:border-white/10 mb-24" />

      {/* My Story / Ambition / Passion */}
      <div className="mb-24 flex flex-col gap-10">
        <motion.div
          variants={animationVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          custom={0}
        >
          <span className="text-xs uppercase tracking-widest text-[#803363] dark:text-[#d4a0c0] font-semibold">
            My Story
          </span>
          <h3 className="text-xl font-semibold dark:text-white/80 mt-1 mb-3">
            Where I Come From
          </h3>
          <p className="text-gray-700 dark:text-white/70 leading-relaxed">
            My career didn&apos;t begin with code, it began with people. Before
            moving into tech, I worked in banking and retail across India, years
            of working with data, managing operations, and building
            relationships. When I moved to Norway, I chose to pivot. I studied
            UX Design because I believed technology should feel human, then
            frontend development because I wanted to build what I was designing.
            Today I work fullstack, with a deep love for interfaces and a
            growing focus on AI.
          </p>
        </motion.div>

        <motion.div
          variants={animationVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          custom={1}
        >
          <span className="text-xs uppercase tracking-widest text-[#803363] dark:text-[#d4a0c0] font-semibold">
            My Ambition
          </span>
          <h3 className="text-xl font-semibold dark:text-white/80 mt-1 mb-3">
            Where I&apos;m Headed
          </h3>
          <p className="text-gray-700 dark:text-white/70 leading-relaxed">
            I want to build products that genuinely help people, with teams that
            care about craft. I&apos;m growing deeper into AI integration and
            fullstack engineering, drawn to the intersection of intelligent
            systems and thoughtful design. My goal is to see the whole product,
            from data to interface, and make every part of it better.
          </p>
        </motion.div>

        <motion.div
          variants={animationVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          custom={2}
        >
          <span className="text-xs uppercase tracking-widest text-[#803363] dark:text-[#d4a0c0] font-semibold">
            My Passion
          </span>
          <h3 className="text-xl font-semibold dark:text-white/80 mt-1 mb-3">
            What Drives Me
          </h3>
          <p className="text-gray-700 dark:text-white/70 leading-relaxed">
            What drives me is the feeling when something just works, when an
            interface feels effortless, when a feature solves a real problem
            quietly. I care about accessibility, about details others might
            overlook, and about the person on the other side of the screen.
            That&apos;s what gets me going every day.
          </p>
        </motion.div>
      </div>

      <hr className="border-t border-black/6 dark:border-white/10 mb-24" />

      {/* Section 2 — How I Work */}
      <div className="mb-24">
        <h3 className="text-2xl font-semibold dark:text-white/80 mb-6 text-center">
          How I Work
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {processSteps.map((item, index) => (
            <motion.div
              key={item.step}
              className="bg-white border rounded-xl p-6 dark:bg-white/10 dark:border-white/10"
              variants={animationVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              custom={index}
            >
              <span className="text-[#803363] dark:text-[#d4a0c0] text-xl font-bold">
                {item.step}
              </span>
              <h4 className="font-semibold mt-2 dark:text-white/80">
                {item.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-white/60 mt-1">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 3 — UX Case Studies */}
      {/* <div className="mb-16">
        <h3 className="text-2xl font-semibold dark:text-white/80 mb-6 text-center">
          UX Case Studies
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              className="bg-white border rounded-xl overflow-hidden dark:bg-white/10 dark:border-white/10"
              variants={animationVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              custom={index}
            >
              <div className="h-40 bg-gray-200 dark:bg-white/5" />
              <div className="p-6">
                <h4 className="font-semibold text-lg dark:text-white/80">
                  {study.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-white/60 mt-2">
                  {study.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-sm px-3 py-1 rounded-full dark:bg-white/10 dark:text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div> */}

      <hr className="border-t border-black/ dark:border-white/10 mb-24" />

      {/* Section 4 — Beyond Work */}
      <div className="mb-24">
        <h3 className="text-2xl font-semibold dark:text-white/80 mb-6 text-center">
          Beyond Work
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {beyondCode.map((item, index) => (
            <motion.div
              key={item.label}
              className="bg-white border border-black/10 rounded-xl p-4 dark:bg-white/10 dark:border-white/10 flex flex-col gap-2"
              variants={animationVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              custom={index}
            >
              <span className="text-[#803363] dark:text-[#d4a0c0]">
                {iconMap[item.icon]}
              </span>
              <span className="font-medium text-gray-800 dark:text-white/80">
                {item.label}
              </span>
              <span className="text-xs text-gray-500 dark:text-white/50 leading-relaxed">
                {item.tagline}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 5 — Download CV */}
      <motion.div
        className="max-w-[80%] sm:max-w-[40%] mx-auto group"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <a
          href="/sayeda-CV.pdf"
          download
          className="border-2 border-[#803363]/80 px-4 py-2 text-[#803363] font-bold rounded-lg flex items-center justify-center gap-2 outline-none focus:scale-110 hover:scale-110 group-hover:bg-[#803363] group-hover:text-white transition dark:text-white/80 dark:border-white/60 dark:group-hover:bg-white dark:group-hover:text-[#803363]"
        >
          Download CV
          <HiDownload className="opacity-80 text-[#803363] font-bold group-hover:translate-y-1 transition group-hover:text-white dark:group-hover:text-[#803363]" />
        </a>
      </motion.div>
    </section>
  );
};

export default About;
