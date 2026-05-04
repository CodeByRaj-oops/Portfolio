"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const roles = [
  "Frontend Developer",
  "AI Application Builder",
  "Full-Stack Engineer",
];

function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const typed = useTypingEffect(roles);

  return (
    <section className="relative min-h-screen flex flex-col justify-center grid-bg noise overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-success/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        className="relative max-w-6xl mx-auto px-6 pt-28 pb-16 z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status badge */}
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-accent bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Available for internships & collaborations
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none mb-4"
        >
          Raj Anand
        </motion.h1>

        {/* Typed role */}
        <motion.div
          variants={item}
          className="font-mono text-xl md:text-2xl text-accent mb-6 h-8"
        >
          {typed}
          <span className="animate-blink">|</span>
        </motion.div>

        {/* Value prop */}
        <motion.p
          variants={item}
          className="text-subtle text-lg md:text-xl max-w-xl leading-relaxed mb-10"
        >
          I build{" "}
          <span className="text-text font-medium">
            AI-powered web applications
          </span>{" "}
          that solve real problems — combining React frontends, Node.js
          backends, and machine learning models into{" "}
          <span className="text-text font-medium">
            end-to-end working products
          </span>
          .
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center gap-4 mb-14"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent text-bg font-mono text-sm font-medium rounded hover:bg-accent-dim transition-colors glow-accent"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border text-subtle font-mono text-sm rounded hover:border-accent hover:text-accent transition-all duration-200"
          >
            Get in touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center gap-6">
          <a
            href="https://github.com/rajanand"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-accent transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/rajanand"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-accent transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:raj@example.com"
            aria-label="Email"
            className="text-muted hover:text-accent transition-colors"
          >
            <Mail size={18} />
          </a>
          <span className="font-mono text-xs text-muted ml-2">
            Secunderabad, India
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="font-mono text-xs text-muted">scroll</span>
        <ArrowDown size={14} className="text-muted animate-bounce" />
      </motion.div>
    </section>
  );
}
