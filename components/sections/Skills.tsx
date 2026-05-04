"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Frontend",
    color: "accent",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 90 },
      { name: "JavaScript", level: 82 },
      { name: "TypeScript", level: 65 },
    ],
  },
  {
    category: "Backend",
    color: "success",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 78 },
      { name: "MongoDB", level: 72 },
      { name: "REST APIs", level: 80 },
      { name: "Python", level: 75 },
    ],
  },
  {
    category: "AI / ML",
    color: "amber",
    skills: [
      { name: "OpenAI API", level: 78 },
      { name: "scikit-learn", level: 70 },
      { name: "NLP (TF-IDF)", level: 72 },
      { name: "Logistic Regression", level: 70 },
      { name: "Prompt Engineering", level: 75 },
    ],
  },
  {
    category: "Tools",
    color: "subtle",
    skills: [
      { name: "Git / GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 78 },
      { name: "Vercel", level: 72 },
    ],
  },
];

const colorMap: Record<string, string> = {
  accent: "bg-accent",
  success: "bg-success",
  amber: "bg-amber",
  subtle: "bg-subtle",
};

const textColorMap: Record<string, string> = {
  accent: "text-accent",
  success: "text-success",
  amber: "text-amber",
  subtle: "text-subtle",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            03 / Skills
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4">
            Technical skills
          </h2>
          <p className="text-subtle max-w-xl font-mono text-sm">
            Levels reflect honest self-assessment — not marketing copy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.1 }}
              className="bg-surface border border-border rounded-xl p-6"
            >
              <div
                className={`font-mono text-xs ${textColorMap[group.color]} uppercase tracking-widest mb-5`}
              >
                {group.category}
              </div>
              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-text">{skill.name}</span>
                      <span className="font-mono text-xs text-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-border rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${colorMap[group.color]} rounded-full`}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          delay: gi * 0.1 + si * 0.05 + 0.2,
                          duration: 0.6,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
