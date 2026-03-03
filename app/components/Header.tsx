"use client";
import { motion } from "motion/react";
import { links, socialLinks } from "@/lib/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="z-999 relative">
      <motion.div
        className="fixed top-0 left-1/2 h-18 w-full rounded-none border border-white/40 bg-white/80 shadow-lg shadow-black/3 backdrop-blur sm:top-6 sm:h-13 sm:w-xl sm:rounded-full"
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
      ></motion.div>

      {/* Social icons — fixed top right */}
      <div className="fixed top-[0.9rem] right-10 sm:top-[1.85rem] flex items-center gap-3 z-999">
        <a
          href={socialLinks[0].url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-gray-600 hover:text-gray-900 dark:text-white/60 dark:hover:text-white transition text-xl"
        >
          <FaGithub />
        </a>
        <a
          href={socialLinks[1].url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-gray-600 hover:text-[#0077b5] dark:text-white/60 dark:hover:text-[#0077b5] transition text-xl"
        >
          <FaLinkedin />
        </a>
        <a
          href={socialLinks[2].url}
          aria-label="Email"
          className="text-gray-600 hover:text-[#803363] dark:text-white/60 dark:hover:text-[#d4a0c0] transition text-2xl"
        >
          <HiMail />
        </a>
      </div>

      <nav className="flex fixed top-[0.15rem] left-1/2 h-12 -translate-x-1/2 py-2 sm:top-[1.7rem] sm:h-[initial] sm:py-0">
        <ul className="flex w-88 flex-wrap items-center justify-center gap-y-1 text-[0.9rem] font-medium text-gray-500 sm:w-[initial] sm:flex-nowrap sm:gap-5">
          {links.map((link) => {
            const isActive = pathname === link.path;
            return (
              <motion.li
                className="h-3/4 flex items-center justify-center relative"
                key={link.path}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <Link
                  className={clsx(
                    "flex w-full items-center justify-center px-3 py-3 hover:text-gray-900 transition",
                    { "text-gray-900": isActive },
                  )}
                  href={link.path}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      className="bg-gray-100 rounded-full absolute inset-0 -z-10"
                      layoutId="activeSection"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    ></motion.span>
                  )}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
