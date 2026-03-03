"use client";

// import { useState } from "react";
import { motion } from "motion/react";
// import { AnimatePresence } from "motion/react";
import type { ExperienceEntry } from "@/lib/experience";

type Props = {
  item: ExperienceEntry;
  index: number;
};

const animationVariants = {
  initial: { opacity: 0, y: 100 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * index },
  }),
};

const ExperienceCard = ({ item, index }: Props) => {
  // const [isOpen, setIsOpen] = useState(false);
  // const hasDetails =
  //   (item.challenges && item.challenges.length > 0) ||
  //   (item.learnings && item.learnings.length > 0) ||
  //   (item.achievements && item.achievements.length > 0) ||
  //   (item.metrics && item.metrics.length > 0);

  return (
    <motion.div
      className="bg-white border border-black/[0.1] rounded-xl p-6 dark:bg-white/10 dark:border-white/10"
      variants={animationVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      custom={index}
    >
      <h3 className="text-lg font-semibold dark:text-white/90">{item.title}</h3>
      <p className="text-sm text-[#803363] dark:text-[#d4a0c0] font-medium mt-1">
        {item.company}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        {item.date}
      </p>
      <p className="text-gray-700 dark:text-white/70 mt-3 text-sm leading-relaxed">
        {item.description}
      </p>

      {/* TODO: uncomment when real content is added to experience entries
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-black/[0.08] dark:border-white/10 flex flex-col gap-4">
              {item.challenges && item.challenges.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white/80 mb-1">
                    Challenges
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-white/60 leading-relaxed">
                    {item.challenges}
                  </p>
                </div>
              )}
              {item.learnings && item.learnings.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white/80 mb-1">
                    What I Learned
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-white/60 leading-relaxed">
                    {item.learnings}
                  </p>
                </div>
              )}
              {item.achievements && item.achievements.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white/80 mb-1">
                    Achievements
                  </h4>
                  <ul className="list-disc list-inside flex flex-col gap-1">
                    {item.achievements.map((a, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-white/60 leading-relaxed">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {item.metrics && item.metrics.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white/80 mb-1">
                    Impact
                  </h4>
                  <ul className="list-disc list-inside flex flex-col gap-1">
                    {item.metrics.map((m, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-white/60 leading-relaxed">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasDetails && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-4 text-sm font-medium text-[#803363] dark:text-[#d4a0c0] hover:underline transition-colors"
        >
          {isOpen ? "View less ↑" : "View more ↓"}
        </button>
      )}
      */}
    </motion.div>
  );
};

export default ExperienceCard;
