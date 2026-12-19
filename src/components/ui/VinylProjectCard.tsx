"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock3, Code2, GraduationCap, Leaf, Puzzle, Sparkles, Terminal, Workflow } from "lucide-react";
import type { Project } from "@/types/portfolio";

const iconMap = { Sparkles, KeyRound: Puzzle, Workflow, Leaf, GraduationCap, Clock3, Terminal };
const labelMap: Record<Project["category"], string> = { Extensions: "EXT", Python: "PY", "Web / Product": "WEB", "Dev Tools": "DEV" };
const colorMap: Record<Project["category"], string> = { Extensions: "label-violet", Python: "label-blue", "Web / Product": "label-green", "Dev Tools": "label-cyan" };
const editionMap: Record<string, string> = { inspem: "01", "passkey-wallet": "02", pyoperator: "03", ecos: "04", chronowork: "05", trainssh: "06" };

interface VinylProjectCardProps { project: Project }

export function VinylProjectCard({ project }: VinylProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = iconMap[project.icon as keyof typeof iconMap] ?? Code2;
  return (
    <motion.article className="vinyl-card" whileHover={shouldReduceMotion ? undefined : { y: -5 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
      <a className="project-card-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}>
        <div className={`album-scene album-${project.slug}`}>
          <div className="album-sleeve"><div className="sleeve-art"><div className="sleeve-orbit orbit-one" /><div className="sleeve-orbit orbit-two" /><div className="sleeve-art-content"><span className="sleeve-edition">SIDE A · {editionMap[project.slug] ?? "00"}</span><Icon className="sleeve-icon" size={36} strokeWidth={1.35} /><span className="sleeve-title">{project.title}</span><span className="sleeve-bottom">H · J / SELECTED WORKS</span></div></div></div>
          <motion.div className="vinyl-record" animate={shouldReduceMotion ? undefined : { x: 0 }} whileHover={shouldReduceMotion ? undefined : { x: 38 }} transition={{ type: "spring", stiffness: 220, damping: 20 }}><div className="record-spin-wrap"><div className="record-grooves" /><div className={`record-label ${colorMap[project.category]}${project.slug === "chronowork" ? " label-amber" : ""}`}><span>{labelMap[project.category]}</span><Icon size={17} /></div></div></motion.div>
          <span className="play-open"><ArrowUpRight size={18} /></span>
        </div>
        <div className="project-meta"><div className="project-title-row"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><span className="project-arrow"><ArrowUpRight size={17} /></span></div><p>{project.description}</p><div className="tag-list project-tags">{project.stack.map((item) => <span className="technology-tag" key={item}>{item}</span>)}</div></div>
      </a>
    </motion.article>
  );
}
