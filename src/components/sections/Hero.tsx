"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { HiArrowDown } from "react-icons/hi";
import { personalInfo } from "@/data/personal";

const socialLinks = [
  { icon: FiLinkedin, href: personalInfo.links.linkedin, label: "LinkedIn" },
  { icon: FiGithub, href: personalInfo.links.github, label: "GitHub" },
  { icon: FiMail, href: `mailto:${personalInfo.links.email}`, label: "Email" },
];

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      {/* Content */}
      <div className="max-w-4xl w-full flex flex-col items-center text-center gap-5">
        {/* Greeting */}
        <motion.p
          {...fadeUp(0.1)}
          className="font-mono text-primary text-base md:text-lg tracking-widest uppercase"
        >
          Hi, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.25)}
          className="text-5xl md:text-7xl font-bold text-text-primary leading-tight tracking-tight"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Typewriter */}
        <motion.div {...fadeUp(0.45)} className="h-8 flex items-center">
          <span className="font-mono text-lg md:text-2xl text-secondary">
            <TypeAnimation
              sequence={[
                "Software Engineering Technician",
                2000,
                "Full Stack Developer",
                2000,
                "MERN Stack Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              deletionSpeed={65}
              repeat={Infinity}
              cursor
            />
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          {...fadeUp(0.6)}
          className="max-w-xl text-text-secondary text-base md:text-lg leading-relaxed"
        >
          {personalInfo.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeUp(0.75)}
          className="flex flex-wrap gap-4 justify-center mt-2"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3 rounded-lg bg-primary text-white font-semibold text-sm tracking-wide shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors duration-200"
          >
            View My Work
          </motion.button>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3 rounded-lg border border-border text-text-primary font-semibold text-sm tracking-wide hover:border-primary/60 hover:text-primary transition-all duration-200"
          >
            Download Resume
          </motion.a>
        </motion.div>

        {/* Social Icons */}
        <motion.div {...fadeUp(0.9)} className="flex items-center gap-5 mt-2">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="text-text-secondary hover:text-primary transition-colors duration-200"
            >
              <Icon size={22} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToProjects}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-secondary hover:text-primary transition-colors duration-200"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiArrowDown size={22} />
        </motion.div>
      </motion.button>
    </section>
  );
}
