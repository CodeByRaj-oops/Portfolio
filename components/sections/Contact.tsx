"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "anandraj48073@gmail.com",
    href: "mailto:anandraj48073@gmail.com",
    cta: "Send an email",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/CodeByRaj-oops",
    href: "https://github.com/CodeByRaj-oops",
    cta: "View my code",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/raj-anand-18978a317",
    href: "https://linkedin.com/in/raj-anand-18978a317",
    cta: "Connect",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            05 / Contact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4">
            Let&apos;s work together
          </h2>
          <p className="text-subtle max-w-xl leading-relaxed">
            I&apos;m open to internship opportunities, freelance projects, and
            collaborative builds — especially anything that sits at the
            intersection of frontend and AI. If you have a real problem to
            solve, reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="group bg-surface border border-border rounded-xl p-6 hover:border-accent/40 transition-all duration-200 flex flex-col gap-4"
              >
                <div className="p-2.5 bg-accent/10 border border-accent/20 rounded-lg w-fit">
                  <Icon size={18} className="text-accent" />
                </div>
                <div>
                  <div className="font-mono text-xs text-muted mb-1">
                    {l.label}
                  </div>
                  <div className="text-text text-sm font-medium">{l.value}</div>
                </div>
                <div className="mt-auto flex items-center gap-2 font-mono text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  {l.cta}
                  <ArrowRight size={12} />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-12 border border-accent/20 bg-accent/5 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <div className="font-display text-2xl font-bold text-text mb-2">
              Hiring a frontend/AI developer?
            </div>
            <p className="text-subtle text-sm">
              I&apos;m available for internships starting mid-2026. I bring both
              UI skills and ML understanding to the table.
            </p>
          </div>
          <a
            href="mailto:anandraj48073@gmail.com"
            className="shrink-0 px-6 py-3 bg-accent text-bg font-mono text-sm font-medium rounded hover:bg-accent-dim transition-colors glow-accent whitespace-nowrap"
          >
            Get in touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
