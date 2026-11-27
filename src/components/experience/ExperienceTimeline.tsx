"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  skills: string[];
  isCurrent?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    period: "02/2023 — Present",
    role: "BSc (Hons) in Information Technology — Software Engineering",
    company: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Malabe, Sri Lanka",
    isCurrent: true,
    summary:
      "Undergraduate studies focused on software architecture, databases, and distributed systems alongside independent open-source and full-stack project work.",
    achievements: [
      "Built and shipped developer tools and AI evaluation services including SiftBench, CloudOps-Agent, and AdminKit (admin-kit-yu).",
      "Developed full-stack and mobile applications across TypeScript, Next.js, Nest.js, Python/FastAPI, Docker, PostgreSQL, and MongoDB.",
    ],
    skills: [
      "TypeScript",
      "Next.js",
      "Python",
      "FastAPI",
      "Nest.js",
      "Docker",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    period: "03/2024 — Present",
    role: "Data Processing & Analyzing Associate",
    company: "Soundmouse Sri Lanka",
    location: "Colombo 2, Sri Lanka",
    isCurrent: true,
    summary:
      "Processing and verifying international commercial broadcast metadata for global media monitoring operations.",
    achievements: [
      "Audited and processed overseas commercial metadata records with strict accuracy requirements.",
      "Operated internal enterprise verification and analytics pipelines on daily production schedules.",
    ],
    skills: ["Metadata Processing", "Data Verification", "QA", "Internal Tooling"],
  },
  {
    period: "05/2023 — 09/2023",
    role: "Customer Experience Associate",
    company: "Dialog Axiata PLC",
    location: "Colombo 3, Sri Lanka",
    summary:
      "Handled customer operations and technical troubleshooting support for telecommunications services.",
    achievements: [
      "Investigated IT administration issues, diagnostic logs, and service-level technical tickets.",
      "Coordinated with engineering and operations teams to resolve escalated billing and connectivity disputes.",
    ],
    skills: ["IT Administration", "Troubleshooting", "Client Support", "Operations"],
  },
];

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 space-y-2.5">
          <div className="font-mono text-xs text-cyan-400 tracking-wider uppercase">
            02 / Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience &amp; Education
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Industry work in data operations and technical support alongside undergraduate software engineering.
          </p>
        </div>

        {/* Timeline list */}
        <div className="relative border-l border-zinc-800 ml-2.5 sm:ml-4 space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="relative pl-6 sm:pl-9"
            >
              {/* Timeline node */}
              <div
                className={`absolute -left-[7px] top-2 h-3 w-3 rounded-none border-2 border-zinc-950 ${
                  exp.isCurrent ? "bg-cyan-400" : "bg-zinc-600"
                }`}
              />

              <div className="rounded-none border border-zinc-800/80 bg-zinc-900/75 p-6 hover:border-zinc-700 hover:bg-zinc-900/95 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                      <span className="font-medium text-cyan-400">{exp.company}</span>
                      <span>·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-300 bg-zinc-950 border border-zinc-800 px-2.5 py-1 w-fit shrink-0">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 mb-4">{exp.summary}</p>

                {/* Key Achievements */}
                <div className="space-y-2 mb-5">
                  {exp.achievements.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs text-zinc-400">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech & Competency Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/60">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-none bg-zinc-950 border border-zinc-800 px-2 py-0.5 text-[11px] font-mono text-zinc-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ExperienceTimeline;
