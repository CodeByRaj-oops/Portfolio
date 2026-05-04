"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  {
    label: "Currently studying",
    value: "B.Tech CSE, 2023–2027",
    sub: "CGPA 8.3",
  },
  { label: "CGPA", value: "8.3 / 10", sub: "Consistent performance" },
  {
    label: "Focus area",
    value: "AI-integrated full-stack",
    sub: "React + ML",
  },
  {
    label: "English",
    value: "Cambridge C1 Advanced",
    sub: "Certified proficiency",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            01 / About
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">
            Who I am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-subtle leading-relaxed"
          >
            <p>
              I&apos;m a fourth-year CSE student who builds things that actually
              work. My focus is where{" "}
              <span className="text-text">frontend engineering meets AI</span> —
              not just wiring up APIs, but understanding the models underneath.
            </p>
            <p>
              I built{" "}
              <span className="text-accent font-medium">Tax AI</span> because
              Indian tax filing is genuinely broken for most people. I used NLP
              and OpenAI to make it conversational. That project taught me more
              than any course — about{" "}
              <span className="text-text">
                system architecture, API rate limits, and prompt engineering
              </span>{" "}
              under real constraints.
            </p>
            <p>
              Right now I&apos;m going deeper on ML internals — not just
              calling models but building them. My fake news detector uses
              TF-IDF + logistic regression from scratch.
            </p>
            <p>
              <span className="text-text font-medium">
                What I want to work on next:
              </span>{" "}
              AI tools that are genuinely useful to people who aren&apos;t
              technical — reducing friction between humans and software.
            </p>
          </motion.div>

          {/* Fact cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="bg-surface border border-border rounded-lg p-5 hover:border-accent/30 transition-colors"
              >
                <div className="font-mono text-xs text-muted mb-2">
                  {f.label}
                </div>
                <div className="font-display text-base font-bold text-text leading-tight mb-1">
                  {f.value}
                </div>
                <div className="font-mono text-xs text-subtle">{f.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
