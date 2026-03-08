"use client";

import { motion } from "motion/react";
import {
  FaBriefcase,
  FaPaintBrush,
  FaCode,
  FaLayerGroup,
  FaRobot,
} from "react-icons/fa";

const journeySteps = [
  {
    icon: <FaBriefcase />,
    label: "Banking & Sales",
    year: "2003–2012",
    current: false,
  },
  {
    icon: <FaPaintBrush />,
    label: "UX Design",
    year: "2020–2021",
    current: false,
  },
  {
    icon: <FaCode />,
    label: "Frontend Dev",
    year: "2021–2023",
    current: false,
  },
  {
    icon: <FaLayerGroup />,
    label: "Fullstack",
    year: "2023–2024",
    current: false,
  },
  { icon: <FaRobot />, label: "AI Integration", year: "2024 →", current: true },
];

const JourneyMap = () => {
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-semibold dark:text-white/80 mb-12 text-center">
        My Journey
      </h3>

      {/* Desktop — horizontal */}
      <div className="hidden sm:block relative">
        {/* Connecting line behind circles */}
        <div className="absolute top-7 left-[9%] right-[9%] h-2px border-t-2 border-dashed border-[#803363]/30 dark:border-[#d4a0c0]/20" />

        <div className="flex justify-between relative z-10">
          {journeySteps.map((step, index) => (
            <motion.div
              key={step.label}
              className="flex flex-col items-center gap-2 w-1/5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.4 }}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-xl border-2 transition-all
                  ${
                    step.current
                      ? "bg-[#803363] border-[#803363] text-white shadow-lg shadow-[#803363]/30"
                      : "bg-white border-[#803363] text-[#803363] dark:bg-white/10 dark:border-[#d4a0c0] dark:text-[#d4a0c0]"
                  }`}
              >
                {step.icon}
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-white/80 text-center leading-tight">
                {step.label}
              </span>
              <span className="text-xs text-gray-400 dark:text-white/40">
                {step.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile — vertical */}
      <div className="flex sm:hidden flex-col">
        {journeySteps.map((step, index) => (
          <motion.div
            key={step.label}
            className="flex items-start gap-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center text-base border-2
                  ${
                    step.current
                      ? "bg-[#803363] border-[#803363] text-white"
                      : "bg-white border-[#803363] text-[#803363] dark:bg-white/10 dark:border-[#d4a0c0] dark:text-[#d4a0c0]"
                  }`}
              >
                {step.icon}
              </div>
              {index < journeySteps.length - 1 && (
                <div className="w-o.5 h-8 border-l-2 border-dashed border-[#803363]/30 dark:border-[#d4a0c0]/20" />
              )}
            </div>
            <div className="pt-2 pb-4">
              <span className="text-sm font-medium text-gray-800 dark:text-white/80">
                {step.label}
              </span>
              <span className="block text-xs text-gray-400 dark:text-white/40 mt-0.5">
                {step.year}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default JourneyMap;
