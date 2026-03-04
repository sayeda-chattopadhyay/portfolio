"use client";

import { motion } from "motion/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";


const contactMethods = [
  {
    icon: <HiMail className="text-2xl" />,
    label: "Email",
    value: "sayeda.b@gmail.com",
    href: "mailto:sayeda.b@gmail.com",
    hoverColor: "hover:text-[#803363] dark:hover:text-[#d4a0c0]",
  },
  {
    icon: <FaLinkedin className="text-2xl" />,
    label: "LinkedIn",
    value: "linkedin.com/in/sayedac",
    href: "https://www.linkedin.com/in/sayedac/",
    hoverColor: "hover:text-[#0077b5] dark:hover:text-[#0077b5]",
  },
  {
    icon: <FaGithub className="text-2xl" />,
    label: "GitHub",
    value: "github.com/sayeda-chattopadhyay",
    href: "https://github.com/sayeda-chattopadhyay",
    hoverColor: "hover:text-gray-900 dark:hover:text-white",
  },
];

export default function ContactPage() {
  return (
    <section className="max-w-208 mx-auto sm:mt-20 mb-40 px-4 py-2">
      {/* Heading */}
      <motion.div
        className="mb-14 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-xs uppercase tracking-widest text-[#803363] dark:text-[#d4a0c0] font-semibold">
          Get in touch
        </span>
        <h1 className="text-4xl font-bold dark:text-white/90 mt-2 mb-4">
          Let&apos;s talk.
        </h1>
        <p className="text-gray-600 dark:text-white/60 leading-relaxed max-w-md mx-auto">
          Whether you have a project in mind, want to collaborate, or just want
          to say hi. I&apos;d love to hear from you.
        </p>
      </motion.div>

      {/* Contact cards */}
      <div className="flex flex-col gap-4 mb-14">
        {contactMethods.map((method, index) => (
          <motion.a
            key={method.label}
            href={method.href}
            target={method.href.startsWith("mailto") ? undefined : "_blank"}
            rel={
              method.href.startsWith("mailto")
                ? undefined
                : "noopener noreferrer"
            }
            className={`flex items-center gap-5 bg-white border border-black/8 rounded-xl px-6 py-5 dark:bg-white/10 dark:border-white/10 text-gray-600 dark:text-white/60 ${method.hoverColor} transition group`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index + 0.3, duration: 0.4 }}
            whileHover={{ x: 4 }}
          >
            <span className="shrink-0">{method.icon}</span>
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 dark:text-white/30 mb-0.5">
                {method.label}
              </p>
              <p className="font-medium text-gray-800 dark:text-white/80 group-hover:underline underline-offset-2">
                {method.value}
              </p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Availability note */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        <p className="text-sm text-gray-400 dark:text-white/50 flex items-center justify-center gap-1">
          <MdLocationOn className="text-base" />
          Based in Norway · Open to remote opportunities
        </p>
      </motion.div>
    </section>
  );
}
