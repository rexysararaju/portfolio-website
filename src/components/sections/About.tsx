"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { FiCode, FiLayers, FiPackage } from "react-icons/fi";
import { personalInfo } from "@/data/personal";

const stats = [
  { icon: FiPackage, value: "2", label: "Projects Built" },
  { icon: FiCode,    value: "3+", label: "Languages"     },
  { icon: FiLayers,  value: "Full", label: "Stack"       },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          {...fadeUp(0)}
          animate={inView ? fadeUp(0).animate : fadeUp(0).initial}
          className="mb-16 text-center"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            About Me
          </h2>
          <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — profile photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl scale-110 -z-10" />
              {/* Border gradient wrapper */}
              <div className="p-[2px] rounded-2xl bg-gradient-to-br from-primary via-border to-secondary">
                <div className="rounded-2xl overflow-hidden w-64 h-72 md:w-72 md:h-80 bg-surface">
                  <Image
                    src="/images/profile.jpg"
                    alt="Rexy Sara Raju"
                    width={288}
                    height={320}
                    className="w-full h-full object-cover"
                    priority
                    onError={(e) => {
                      // Fallback: show initials placeholder if image missing
                      const target = e.currentTarget as HTMLImageElement;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full flex items-center justify-center bg-surface">
                            <span class="text-6xl font-bold text-primary/60 font-mono">RSR</span>
                          </div>`;
                      }
                    }}
                  />
                </div>
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 bg-surface border border-border rounded-xl px-3 py-2 shadow-lg"
              >
                <p className="text-xs font-mono text-secondary">
                  &lt;/&gt; open to work
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — bio + stats */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-text-primary">
                Software Engineering Student &amp;{" "}
                <span className="text-primary">Full Stack Developer</span>
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {personalInfo.bio}
              </p>
              <p className="text-text-secondary leading-relaxed">
                I enjoy turning complex problems into simple, elegant solutions.
                Whether it&apos;s architecting a backend API, crafting pixel-perfect
                UIs, or building OCR pipelines — I care deeply about the quality
                and impact of what I ship.
              </p>
            </motion.div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-3 mt-2">
              {stats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: 0.35 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center gap-2 cursor-default group transition-colors hover:border-primary/40"
                >
                  <Icon
                    size={20}
                    className="text-primary group-hover:text-secondary transition-colors duration-200"
                  />
                  <span className="text-2xl font-bold text-text-primary font-mono">
                    {value}
                  </span>
                  <span className="text-xs text-text-secondary text-center leading-tight">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors duration-200 group"
              >
                Let&apos;s connect
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
