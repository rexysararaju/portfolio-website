"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { HiAcademicCap } from "react-icons/hi";

interface TimelineEntry {
  id: string;
  type: "education" | "work";
  title: string;
  organization: string;
  location?: string;
  period: string;
  current: boolean;
  description: string[];
  tags: string[];
}

const timeline: TimelineEntry[] = [
  {
    id: "set-student",
    type: "education",
    title: "Software Engineering Technician",
    organization: "College Program",
    period: "2023 — Present",
    current: true,
    description: [
      "Studying core software engineering concepts including data structures, algorithms, and system design.",
      "Gaining hands-on experience in full-stack development through practical projects.",
      "Built Fitory (MERN fitness tracker) and FreshTrace (OCR-based food management system) as capstone-level projects.",
      "Developing proficiency across multiple languages: Java, C#, C, and JavaScript.",
    ],
    tags: ["Full Stack", "MERN", "Java", "C#", "Algorithms"],
  },
];

function TimelineCard({
  entry,
  index,
  inView,
  isLast,
}: {
  entry: TimelineEntry;
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  return (
    <div className="relative flex gap-6 md:gap-10">
      {/* Left: dot + line */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-1"
        >
          {/* Outer ring pulse */}
          {entry.current && (
            <motion.div
              animate={{ scale: [1, 1.7, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-primary"
            />
          )}
          <div
            className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 ${
              entry.current
                ? "bg-primary/20 border-primary"
                : "bg-surface border-border"
            }`}
          >
            <HiAcademicCap
              size={18}
              className={entry.current ? "text-primary" : "text-text-secondary"}
            />
          </div>
        </motion.div>

        {/* Connecting line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="w-px flex-1 mt-2 bg-gradient-to-b from-primary/50 to-border"
          />
        )}
      </div>

      {/* Right: card */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
        transition={{ duration: 0.65, delay: 0.25 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`flex-1 pb-12 ${isLast ? "pb-0" : ""}`}
      >
        <div className="bg-surface border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors duration-300 group">
          {/* Badge row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {entry.current && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Current
              </span>
            )}
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full border font-mono capitalize ${
                entry.type === "education"
                  ? "border-secondary/30 text-secondary bg-secondary/10"
                  : "border-primary/30 text-primary bg-primary/10"
              }`}
            >
              {entry.type}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors duration-200 mb-0.5">
            {entry.title}
          </h3>
          <p className="text-sm font-semibold text-secondary mb-3">
            {entry.organization}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
              <FiCalendar size={12} />
              {entry.period}
            </span>
            {entry.location && (
              <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
                <FiMapPin size={12} />
                {entry.location}
              </span>
            )}
          </div>

          {/* Description bullets */}
          <ul className="flex flex-col gap-2 mb-5">
            {entry.description.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 12 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
                transition={{
                  duration: 0.4,
                  delay: 0.45 + index * 0.15 + i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex gap-2.5 text-sm text-text-secondary leading-relaxed"
              >
                <span className="text-primary mt-1.5 shrink-0 text-xs">▹</span>
                {point}
              </motion.li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-md bg-background border border-border text-text-secondary font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 px-6 bg-surface/40">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            My journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Experience &amp; Education
          </h2>
          <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div>
          {timeline.map((entry, i) => (
            <TimelineCard
              key={entry.id}
              entry={entry}
              index={i}
              inView={inView}
              isLast={i === timeline.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
