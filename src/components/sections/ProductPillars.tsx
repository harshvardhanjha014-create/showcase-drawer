import { Palette, Puzzle, Workflow } from "lucide-react";
import { profile } from "@/data/profile";

const iconMap = { Puzzle, Workflow, Palette };

export function ProductPillars() {
  return (
    <section className="pillars-section" id="about">
      <div className="section-heading"><div><span className="section-kicker">THE TOOLKIT</span><h2>What I like to build</h2></div><span className="section-note">Three lanes, one curious mind.</span></div>
      <div className="pillars-grid">
        {profile.pillars.map((pillar, index) => {
          const Icon = iconMap[pillar.icon as keyof typeof iconMap];
          return <article className="pillar-card" key={pillar.title}><div className="pillar-top"><span className="pillar-index">0{index + 1}</span><div className="pillar-icon"><Icon size={19} /></div></div><h3>{pillar.title}</h3><p>{pillar.description}</p><div className="tag-list">{pillar.technologies.map((technology) => <span className="technology-tag" key={technology}>{technology}</span>)}</div></article>;
        })}
      </div>
    </section>
  );
}
