"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSharp,
  SiCss,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbLetterC } from "react-icons/tb";
import { IconType } from "react-icons";
import { skills, skillCategories } from "@/data/skills";
import { Skill } from "@/types";

const iconMap: Record<string, { icon: IconType; color: string }> = {
  JavaScript:    { icon: SiJavascript,  color: "#F7DF1E" },
  Java:          { icon: FaJava,        color: "#ED8B00" },
  "C#":          { icon: SiSharp,       color: "#239120" },
  C:             { icon: TbLetterC,     color: "#A8B9CC" },
  React:         { icon: SiReact,       color: "#61DAFB" },
  HTML:          { icon: SiHtml5,       color: "#E34F26" },
  CSS:           { icon: SiCss,         color: "#1572B6" },
  "Tailwind CSS":{ icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js":     { icon: SiNodedotjs,   color: "#339933" },
  Express:       { icon: SiExpress,     color: "#e2e8f0" },
  MongoDB:       { icon: SiMongodb,     color: "#47A248" },
};

function ProgressBar({
  proficiency,
  inView,
  delay,
}: {
  proficiency: number;
  inView: boolean;
  delay: number;
}) {
  return (
    <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
        initial={{ width: 0 }}
        animate={{ width: inView ? `${proficiency}%` : 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

function SkillCard({
  skill,
  index,
  inView,
}: {
  skill: Skill;
  index: number;
  inView: boolean;
}) {
  const { icon: Icon, color } = iconMap[skill.name] ?? {
    icon: SiJavascript,
    color: "#94a3b8",
  };
  const delay = 0.1 + (index % 6) * 0.08;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-3 group hover:border-primary/40 transition-colors duration-200 cursor-default"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded-lg bg-background"
            style={{ color }}
          >
            <Icon size={22} />
          </div>
          <span className="text-sm font-medium text-text-primary">
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-mono text-text-secondary">
          {skill.proficiency}%
        </span>
      </div>
      <ProgressBar
        proficiency={skill.proficiency}
        inView={inView}
        delay={delay + 0.15}
      />
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeTab === "all"
      ? skills
      : skills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" ref={ref} className="py-24 px-6 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            What I work with
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Skills &amp; Technologies
          </h2>
          <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {skillCategories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeTab === key
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                  : "border-border text-text-secondary hover:border-primary/50 hover:text-text-primary"
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
