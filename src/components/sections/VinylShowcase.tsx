"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";
import { VinylProjectCard } from "@/components/ui/VinylProjectCard";

const filters = ["All", "Extensions", "Python", "Web / Product", "Dev Tools"] as const;
type Filter = (typeof filters)[number];

export function VinylShowcase() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter as ProjectCategory), [activeFilter]);
  return (
    <section className="showcase-section" id="projects">
      <div className="section-heading showcase-heading"><div><span className="section-kicker">A FEW RECENT FAVORITES</span><h2>On repeat</h2></div><span className="project-count">{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span></div>
      <div className="filter-row" role="group" aria-label="Filter projects">
        {filters.map((filter) => <button aria-pressed={activeFilter === filter} className={`filter-pill${activeFilter === filter ? " filter-active" : ""}`} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}
      </div>
      <motion.div className="projects-grid" layout>
        {visibleProjects.map((project) => <motion.div key={project.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25 }}><VinylProjectCard project={project} /></motion.div>)}
      </motion.div>
    </section>
  );
}
