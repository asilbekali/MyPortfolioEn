"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Transition } from "framer-motion";

// MUI Icons
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import TerminalIcon from "@mui/icons-material/Terminal";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import TelegramIcon from "@mui/icons-material/Telegram";
import PhoneIcon from "@mui/icons-material/Phone";
import VerifiedIcon from "@mui/icons-material/Verified";

import { SvgIconProps } from "@mui/material";

interface SocialIconProps {
  Icon: React.ElementType<SvgIconProps>;
  href?: string;
  onClick?: () => void;
}

// iOS-style spring curve — explicitly typed so TS accepts "spring" as a literal
const iosSpring: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 24,
  mass: 0.9,
};

export default function Me() {
  const [showModal, setShowModal] = useState(false);

  const handleXClick = () => {
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-purple-500/10 blur-[140px] rounded-full" />
      <div className="absolute top-1/3 left-[65%] -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[350px] h-[220px] sm:h-[350px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="z-10 max-w-2xl w-full">
        {/* PROFILE */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-8 text-center sm:text-left">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...iosSpring, delay: 0.05 }}
            className="relative flex-shrink-0"
          >
            {/* Floating wrapper */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Glow ring */}
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-purple-500/50 via-fuchsia-400/30 to-blue-500/50 blur-md" />

              <motion.div
                whileHover={{ scale: 1.06, rotate: 2 }}
                whileTap={{ scale: 0.97 }}
                transition={iosSpring}
                className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[3px] border-white/10 shadow-2xl ring-1 ring-white/10 bg-[#111]"
              >
                <img
                  src="/me.jpeg"
                  alt="profile"
                  className="w-full h-full object-cover object-center"
                  draggable={false}
                />
              </motion.div>

              {/* iOS-style verified badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...iosSpring, delay: 0.4 }}
                className="absolute bottom-0 right-0 sm:right-1 bg-[#050505] rounded-full p-[3px] shadow-lg"
              >
                <VerifiedIcon
                  sx={{ fontSize: 26 }}
                  className="text-blue-400"
                />
              </motion.div>

              {/* Online status dot */}
              <span className="absolute top-1 right-1 sm:right-2 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#050505] shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...iosSpring, delay: 0.1 }}
          >
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Hey, I'm <span className="text-purple-400">Asilbek</span>
              <br />
              <span className="text-gray-400">A</span> Full-Stack Software Engineer
            </h1>
          </motion.div>
        </div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-sm sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed"
        >
          Full-Stack Software Engineer focused on building scalable backend systems and
          modern web applications. I work with{" "}
          <span className="text-white">Node.js, NestJS, Prisma</span> and love
          turning complex problems into clean architecture and real-world
          solutions.
        </motion.p>

        {/* ACTIONS */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
          className="flex flex-col sm:flex-row flex-wrap items-center gap-4 sm:gap-6"
        >
          {/* CONTACT */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={iosSpring}
            onClick={() =>
              (window.location.href = "mailto:asilbekabdugafforov7@gmail.com")
            }
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-medium shadow-md active:shadow-sm"
          >
            <AlternateEmailIcon sx={{ fontSize: 20 }} />
            Contact Me
          </motion.button>

          {/* PROJECTS */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={iosSpring}
            onClick={() =>
              window.open(
                "https://github.com/asilbekali?tab=repositories",
                "_blank",
              )
            }
            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-gray-700 bg-white/5 backdrop-blur-md px-6 py-3 rounded-xl font-medium"
          >
            <TerminalIcon sx={{ fontSize: 20 }} />
            View Projects
          </motion.button>

          {/* SOCIALS */}
          <div className="flex items-center gap-5 text-gray-400">
            <SocialIcon
              Icon={GitHubIcon}
              href="https://github.com/asilbekali"
            />
            <SocialIcon Icon={LinkedInIcon} href="https://linkedin.com" />
            <SocialIcon Icon={XIcon} onClick={handleXClick} />
            <SocialIcon Icon={TelegramIcon} href="https://t.me/asilbek_nt" />
            <SocialIcon Icon={PhoneIcon} href="tel:+998777567882" />
          </div>
        </motion.div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={iosSpring}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 max-w-sm text-center shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-2">😄 Oops!</h2>
              <p className="text-gray-300">
                Sorry, I don't use X (Twitter). I'm focused on building real
                backend systems 🚀
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={iosSpring}
                onClick={() => setShowModal(false)}
                className="mt-4 px-4 py-2 bg-white text-black rounded-lg font-medium"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* SOCIAL ICON */
const SocialIcon: React.FC<SocialIconProps> = ({ Icon, href, onClick }) => {
  const content = (
    <motion.div
      whileHover={{ scale: 1.25, y: -4 }}
      whileTap={{ scale: 0.88 }}
      transition={iosSpring}
      className="cursor-pointer text-gray-400 hover:text-white"
      onClick={onClick}
    >
      <Icon sx={{ fontSize: 26 }} />
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
};
