"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";

interface Project {
  title: string;
  type: string;
  problem: string;
  solution: string;
  stack: string[];
  github: string;
  live?: string;
  featured?: boolean;
  caseStudy?: {
    context: string;
    architecture: string[];
    challenges: string[];
    outcome: string;
  };
}

const projects: Project[] = [
  {
    title: "Tax AI",
    type: "Featured Case Study",
    problem:
      "Indian tax filing is opaque. Most people either overpay or under-claim deductions because the rules are written for accountants, not individuals. Filing ITR involves 40+ fields, regime comparisons, and section-specific logic.",
    solution:
      "A conversational AI platform that understands natural language tax questions, compares old vs new regime in real-time, and explains deductions in plain terms. React frontend, Node.js backend, OpenAI for NLP.",
    stack: ["React", "Node.js", "Tailwind CSS", "OpenAI API", "Python", "Express"],
    github: "https://github.com/CodeByRaj-oops/TaxAI",
    live: "#",
    featured: true,
    caseStudy: {
      context:
        "India has two tax regimes with different slabs, exemptions, and deduction rules. Switching between them without calculation leads to significant financial loss. No existing tool offered conversational, real-time guidance.",
      architecture: [
        "React frontend with a chat interface and live deduction calculator",
        "Node.js/Express REST API handling session state and prompt construction",
        "Python microservice for tax regime comparison logic (old vs new)",
        "OpenAI GPT-4 for natural language understanding and answer generation",
        "Prompt engineering to constrain the model to Indian tax law context only",
      ],
      challenges: [
        "OpenAI token limits required chunking multi-turn tax Q&A sessions carefully",
        "Regime comparison logic needed deterministic Python code — LLM alone wasn't reliable enough for numerical computation",
        "Preventing hallucination on tax law required system-level prompt guardrails and fallback disclaimers",
      ],
      outcome:
        "Submitted to SIH 2024 and MSME Innovation Challenge 2024. Reached Top 5 in both at college level. Validated the hybrid AI approach: LLM for language, deterministic code for numbers.",
    },
  },
  {
    title: "Fake News Detection",
    type: "ML Project",
    problem:
      "Misinformation spreads faster than corrections. Most people can't distinguish real news from fabricated content at a glance, especially in shared social media posts.",
    solution:
      "NLP pipeline that classifies news articles as real or fake. Uses TF-IDF for feature extraction and Logistic Regression for classification — built from scratch without relying on pre-trained black-box models.",
    stack: ["Python", "scikit-learn", "TF-IDF", "Logistic Regression", "Pandas", "NumPy"],
    github: "https://github.com/CodeByRaj-oops/fake-news-detection",
  },
  
  {
    title: "To-Do App",
    type: "Frontend Project",
    problem:
      "Most todo apps are bloated. Users want something that loads instantly, remembers tasks across sessions, and gets out of the way.",
    solution:
      "Minimal task manager with clean UI, priority labels, and LocalStorage persistence. No backend, no auth, no friction.",
    stack: ["React", "LocalStorage", "Tailwind CSS"],
    github: "https://github.com/CodeByRaj-oops/to-do-list",
    live: "#",
  },
];

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  if (project.featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.1 }}
        className="col-span-full bg-surface border border-accent/30 rounded-xl overflow-hidden"
      >
        {/* Featured header */}
        <div className="bg-accent/5 border-b border-accent/20 px-8 py-3 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            Featured Case Study
          </span>
        </div>

        <div className="p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-3xl font-bold text-text mb-2">
                {project.title}
              </h3>
              <p className="font-mono text-sm text-subtle">
                AI-powered tax advisory for Indian users
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-subtle border border-border px-3 py-2 rounded hover:border-accent hover:text-accent transition-all"
              >
                <Github size={14} /> GitHub
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-xs text-accent border border-accent/40 px-3 py-2 rounded hover:bg-accent hover:text-bg transition-all"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Problem → Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-bg rounded-lg p-5 border border-border">
              <div className="font-mono text-xs text-amber mb-3 uppercase tracking-widest">
                Problem
              </div>
              <p className="text-subtle text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="bg-bg rounded-lg p-5 border border-border">
              <div className="font-mono text-xs text-success mb-3 uppercase tracking-widest">
                Solution
              </div>
              <p className="text-subtle text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((t) => (
              <span
                key={t}
                className="font-mono text-xs bg-accent/10 text-accent px-2.5 py-1 rounded"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Expandable deep dive */}
          {project.caseStudy && (
            <div>
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-2 font-mono text-sm text-accent hover:text-accent-dim transition-colors"
              >
                {expanded ? (
                  <>
                    <ChevronUp size={16} /> Hide deep dive
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} /> Read full case study
                  </>
                )}
              </button>

              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 space-y-6"
                >
                  <div>
                    <div className="font-mono text-xs text-subtle uppercase tracking-widest mb-3">
                      Context
                    </div>
                    <p className="text-subtle text-sm leading-relaxed">
                      {project.caseStudy.context}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-xs text-subtle uppercase tracking-widest mb-3">
                      Architecture
                    </div>
                    <ul className="space-y-2">
                      {project.caseStudy.architecture.map((a, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-subtle"
                        >
                          <span className="font-mono text-accent mt-0.5 shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-mono text-xs text-subtle uppercase tracking-widest mb-3">
                      Key Challenges
                    </div>
                    <ul className="space-y-2">
                      {project.caseStudy.challenges.map((c, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-subtle"
                        >
                          <span className="text-amber mt-0.5 shrink-0">→</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-success/5 border border-success/20 rounded-lg p-5">
                    <div className="font-mono text-xs text-success uppercase tracking-widest mb-2">
                      Outcome
                    </div>
                    <p className="text-subtle text-sm leading-relaxed">
                      {project.caseStudy.outcome}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="bg-surface border border-border rounded-xl p-6 flex flex-col hover:border-accent/20 transition-colors group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="font-mono text-xs text-muted uppercase tracking-widest">
          {project.type}
        </span>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-accent transition-colors"
          >
            <Github size={15} />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="text-muted hover:text-accent transition-colors"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-xl font-bold text-text mb-3 group-hover:text-accent transition-colors">
        {project.title}
      </h3>

      <div className="mb-3">
        <div className="font-mono text-xs text-amber mb-1">Problem</div>
        <p className="text-subtle text-sm leading-relaxed">{project.problem}</p>
      </div>

      <div className="mb-5">
        <div className="font-mono text-xs text-success mb-1">Solution</div>
        <p className="text-subtle text-sm leading-relaxed">{project.solution}</p>
      </div>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span
            key={t}
            className="font-mono text-xs bg-border text-subtle px-2 py-0.5 rounded"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 md:py-32 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            02 / Projects
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4">
            What I&apos;ve built
          </h2>
          <p className="text-subtle max-w-xl">
            Each project starts with a real problem. The code is how I solved
            it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
