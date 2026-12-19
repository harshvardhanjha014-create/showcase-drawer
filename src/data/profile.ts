import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Harshvardhan Jha",
  role: "Product-Minded Developer",
  location: "Bengaluru, India",
  email: "hello@harshvardhan.dev",
  github: "https://github.com/harshvardhanjha014-create",
  bio: "I build thoughtful browser extensions, practical Python automation, and responsive web experiences. I care about the details that make useful software feel effortless.",
  pillars: [
    { title: "Extensions", description: "Small tools that make the web work better.", icon: "Puzzle", technologies: ["JavaScript", "Chrome APIs", "UX"] },
    { title: "Python Automation", description: "Removing repetitive steps with practical scripts.", icon: "Workflow", technologies: ["Python", "Automation", "APIs"] },
    { title: "Web Developer + Designer", description: "Designing and shipping responsive web apps, clean UI systems, and tactile interactions.", icon: "Palette", technologies: ["Next.js", "React", "UI/UX", "Motion"] },
  ],
};
