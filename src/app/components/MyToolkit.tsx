import React from "react";

export default function MyToolkit() {
  const skills = [
    "UI/UX Design",

    "Wireframing",

    "Web Design",

    "Prototyping",

    "Design Systems",

    "React",

    "Next.js",

    "TypeScript",

    "GSAP",

    "Tailwind CSS",

    "Responsive Design",

    "Accessibility",

    "Git",

    "Figma",
  ];
  return (
    <div>
      <aside className="toolkit-sidebar">
        <h2>My Toolkit</h2>
        <div className="skill-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </aside>
    </div>
  );
}
