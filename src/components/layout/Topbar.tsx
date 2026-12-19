"use client";

import { useState } from "react";
import { Check, Copy, Github } from "lucide-react";
import { profile } from "@/data/profile";
import { AmbientPlayer } from "@/components/ui/AmbientPlayer";

export function Topbar() {
  const [copied, setCopied] = useState(false);
  async function copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-context"><span className="context-pulse" /> Portfolio <span className="context-separator">/</span> Home</div>
      <div className="topbar-actions">
        <AmbientPlayer />
        <a className="topbar-github" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /><span>GitHub</span></a>
        <button className="copy-email" onClick={copyEmail} type="button">{copied ? <Check size={15} /> : <Copy size={15} />}<span>{copied ? "Copied" : "Copy Email"}</span></button>
      </div>
    </header>
  );
}
