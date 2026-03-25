"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiJavascript, SiCss } from "react-icons/si";
import { TbScan } from "react-icons/tb";
import { IconType } from "react-icons";
import { projects } from "@/data/projects";
import { Project } from "@/types";

const techIconMap: Record<string, { icon: IconType; color: string }> = {
  MongoDB:    { icon: SiMongodb,    color: "#47A248" },
  Express:    { icon: SiExpress,    color: "#e2e8f0" },
  React:      { icon: SiReact,      color: "#61DAFB" },
  "Node.js":  { icon: SiNodedotjs,  color: "#339933" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  CSS:        { icon: SiCss,       color: "#1572B6" },
  OCR:        { icon: TbScan,       color: "#22d3ee" },
};

const projectMeta: Record<string, { gradient: string; glowColor: string; emoji: string }> = {
  fitory: {
    gradient: "from-primary/20 via-transparent to-transparent",
    glowColor: "rgba(99,102,241,0.15)",
    emoji: "💪",
  },
  freshtrace: {
    gradient: "from-secondary/20 via-transparent to-transparent",
    glowColor: "rgba(34,211,238,0.15)",
    emoji: "🥦",
  },
};

function TechBadge({ name }: { name: string }) {
  const meta = techIconMap[name];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-background border border-border text-xs text-text-secondary font-mono">
      {meta && (
        <meta.icon size={12} style={{ color: meta.color }} />
      )}
      {name}
    </span>
  );
}

function ProjectCard({ project, index, inView }: { project: Project; index: number; inView: boolean }) {
  const meta = projectMeta[project.id] ?? projectMeta.fitory;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.65, delay: 0.15 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative bg-surface border border-border rounded-2xl overflow-hidden flex flex-col transition-colors duration-300 hover:border-primary/40"
      style={{
        boxShadow: "0 0 0 rgba(0,0,0,0)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px ${meta.glowColor}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 rgba(0,0,0,0)";
      }}
    >
      {/* Top gradient band */}
      <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${meta.gradient} pointer-events-none`} />

      {/* Header */}
      <div className="relative px-6 pt-6 pb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{meta.emoji}</span>
          <div>
            <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-text-secondary uppercase tracking-wider">
              Featured Project
            </span>
          </div>
        </div>
        {/* GitHub icon link */}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub`}
            className="text-text-secondary hover:text-primary transition-colors duration-200 mt-1 shrink-0"
          >
            <FiGithub size={20} />
          </a>
        ) : (
          <span
            title="Repository private / coming soon"
            className="text-text-secondary/30 mt-1 shrink-0 cursor-default"
          >
            <FiGithub size={20} />
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-border" />

      {/* Body */}
      <div className="px-6 py-5 flex flex-col gap-4 flex-1">
        <p className="text-text-secondary text-sm leading-relaxed">
          {project.longDescription}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.tech.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 py-4 border-t border-border flex items-center justify-between">
        <span className="text-xs text-text-secondary font-mono">
          {project.tech.length} technologies
        </span>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-secondary transition-colors duration-200"
          >
            Live Demo <FiExternalLink size={13} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Things I&apos;ve built
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Featured Projects
          </h2>
          <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* More projects note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 text-center text-text-secondary text-sm"
        >
          More projects on{" "}
          <a
            href="https://github.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-secondary transition-colors duration-200 underline underline-offset-4"
          >
            GitHub
          </a>
        </motion.p>
      </div>
    </section>
  );
}
