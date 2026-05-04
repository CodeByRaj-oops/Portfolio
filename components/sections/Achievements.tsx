"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, BookOpen, Globe, Award } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Top 5 — MSME Innovation Challenge 2024",
    desc: "National-level competition for innovative solutions addressing MSME sector challenges. Submitted Tax AI platform.",
    color: "amber",
  },
  {
    icon: Award,
    title: "Top 5 — Smart India Hackathon 2024",
    desc: "Competed at college level in SIH 2024 with the Tax AI concept. Cleared internal evaluation rounds.",
    color: "accent",
  },
  {
    icon: BookOpen,
    title: "Machine Learning Specialization — Andrew Ng",
    desc: "Completed the full ML specialization on Coursera. Covers supervised learning, neural networks, and practical ML systems.",
    color: "success",
  },
  {
    icon: Globe,
    title: "Cambridge C1 Advanced English",
    desc: "Certified advanced English proficiency — C1 level. Useful for technical documentation, international collaboration, and communication.",
    color: "subtle",
  },
];

const iconColorMap: Record<string, string> = {
  amber: "text-amber bg-amber/10 border-amber/20",
  accent: "text-accent bg-accent/10 border-accent/20",
  success: "text-success bg-success/10 border-success/20",
  subtle: "text-subtle bg-subtle/10 border-subtle/20",
};

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="py-24 md:py-32 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            04 / Achievements
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">
            Recognition & certs
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="bg-surface border border-border rounded-xl p-6 flex gap-5 items-start hover:border-accent/20 transition-colors"
              >
                <div
                  className={`shrink-0 p-3 rounded-lg border ${iconColorMap[a.color]}`}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <div className="font-medium text-text text-sm mb-1.5 leading-snug">
                    {a.title}
                  </div>
                  <p className="text-subtle text-sm leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
