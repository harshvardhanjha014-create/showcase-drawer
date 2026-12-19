import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  { slug: "inspem", title: "Insp'em", category: "Extensions", description: "A focused browser companion that turns a new tab into a small source of daily inspiration.", stack: ["JavaScript", "Chrome Extension", "CSS"], href: "https://github.com/harshvardhanjha014-create", icon: "Sparkles", featured: true },
  { slug: "passkey-wallet", title: "Passkey Wallet", category: "Extensions", description: "An extension experiment exploring a simpler, safer way to keep passkeys close at hand.", stack: ["JavaScript", "Web Crypto", "Browser APIs"], href: "https://github.com/harshvardhanjha014-create", icon: "KeyRound", featured: true },
  { slug: "pyoperator", title: "PyOperator", category: "Python", description: "A collection of Python automation ideas designed to take repetitive work off your plate.", stack: ["Python", "Automation", "CLI"], href: "https://github.com/harshvardhanjha014-create", icon: "Workflow", featured: true },
  { slug: "ecos", title: "EcoS", category: "Web / Product", description: "A web project exploring clearer, more accessible ways to make sustainable choices.", stack: ["HTML", "CSS", "JavaScript"], href: "https://github.com/harshvardhanjha014-create", icon: "Leaf", featured: false },
  { slug: "chronowork", title: "Chronowork", category: "Web / Product", description: "A product-focused time and workflow tracking app with a calm interface for staying on top of the workday.", stack: ["Next.js", "React", "Workflow", "UI/UX"], href: "https://github.com/harshvardhanjha014-create", icon: "Clock3", featured: true },
  { slug: "trainssh", title: "trainSSH", category: "Dev Tools", description: "An interactive SSH and developer tooling experience that makes command-line concepts approachable on the web.", stack: ["Web", "SSH", "Developer Tools", "Interaction"], href: "https://github.com/harshvardhanjha014-create", icon: "Terminal", featured: true },
];
