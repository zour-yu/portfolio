"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

type ProjectCategory = "all" | "ai-devtools" | "fullstack" | "games";

interface Project {
  id: string;
  name: string;
  year: string;
  role: string;
  category: Exclude<ProjectCategory, "all">;
  summary: string;
  tags: string[];
  packageUrl?: string;
  packageLabel?: string;
  githubUrl: string;
}

const categoryTabs: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-devtools", label: "AI & DevTools" },
  { id: "fullstack", label: "Full-Stack & Services" },
  { id: "games", label: "Games" },
];

const projects: Project[] = [
  {
    id: "siftbench",
    name: "SiftBench",
    year: "Nov 2026",
    role: "Creator & Lead Developer",
    category: "ai-devtools",
    summary:
      "CLI regression-testing tool for LLM prompts and RAG pipelines. Pairs microsecond latency tracking and deterministic assertions with Gemini-backed LLM-as-a-Judge faithfulness scoring (1–5 scale), Jinja2 templates, Rich terminal reports, and strict CI exit codes.",
    tags: ["Python", "Google Gemini", "Typer", "Pydantic", "Jinja2", "Pytest"],
    githubUrl: "https://github.com/zour-yu/siftbench",
  },
  {
    id: "cloudops-agent",
    name: "CloudOps-Agent",
    year: "Nov 2026",
    role: "Creator & Backend Engineer",
    category: "ai-devtools",
    summary:
      "Automated log triage and service health monitor powered by a Gemini Interactions tool-calling loop for endpoint checks and error log parsing. Runs as a FastAPI service behind Nginx in a non-root multi-stage Docker container with Ruff and mocked Pytest CI.",
    tags: ["Python", "FastAPI", "Gemini AI", "Docker", "Nginx", "GitHub Actions"],
    githubUrl: "https://github.com/zour-yu/CloudOps-Agent",
  },
  {
    id: "adminkit",
    name: "AdminKit",
    year: "Nov 2026",
    role: "Core Author",
    category: "ai-devtools",
    summary:
      "Declarative admin dashboard studio generated from OpenAPI 3.0/3.1 specs and published as admin-kit-yu (v0.3.1). Built in a Turborepo monorepo with Gemini workflow synthesis, a zero-eval AST expression evaluator, RBAC gating, schema diagnostics, and Express/FastAPI adapters.",
    tags: ["TypeScript", "Turborepo", "OpenAPI", "React", "Express", "FastAPI"],
    packageUrl: "https://www.npmjs.com/package/admin-kit-yu",
    packageLabel: "npm v0.3.1",
    githubUrl: "https://github.com/zour-yu/admin-kit",
  },
  {
    id: "wildguard",
    name: "WildGuard",
    year: "Oct 2026",
    role: "Full Stack Developer",
    category: "fullstack",
    summary:
      "Wildlife tracking and incident response web app combining Leaflet maps with live Socket.io event updates. Backed by an Express/Node.js API, MongoDB geospatial indexing, and Cloudinary media uploads.",
    tags: ["React", "Node.js", "Socket.io", "Leaflet", "MongoDB", "Cloudinary"],
    githubUrl: "https://github.com/zour-yu/WildGuard-frontend",
  },
  {
    id: "justicenow",
    name: "JusticeNow",
    year: "Oct 2026",
    role: "Full Stack Engineer",
    category: "fullstack",
    summary:
      "Incident reporting and legal assistance app backed by a modular Nest.js API with JWT and Passport Google OAuth2 authentication, paired with a React Native mobile client using Zustand and Firebase push notifications.",
    tags: ["TypeScript", "Nest.js", "React Native", "MongoDB", "OAuth2", "Firebase"],
    githubUrl: "https://github.com/zour-yu/JusticeNow-backend",
  },
  {
    id: "minishootergame",
    name: "MiniShooterGame",
    year: "Oct 2026",
    role: "Gameplay & Systems Developer",
    category: "games",
    summary:
      "Unity action shooter written in C# featuring custom ShaderLab/HLSL shaders, enemy AI states, modular weapon combat, a programmatic character builder, and a moveset auditor alongside MCP editor tooling.",
    tags: ["Unity", "C#", "ShaderLab", "HLSL", "MCP"],
    githubUrl: "https://github.com/zour-yu/MiniShooterGame",
  },
  {
    id: "ds-project",
    name: "Healthcare Microservices",
    year: "Apr 2026",
    role: "Distributed Systems Developer",
    category: "fullstack",
    summary:
      "Seven-service healthcare and telemedicine system isolating auth, patient, doctor, appointment, video consultation, payment, and notification nodes in Docker. Connects Stripe webhooks, Agora/Jitsi video rooms, Twilio/Firebase alerts, and a React 19 dashboard.",
    tags: ["Node.js", "Express", "React 19", "Docker", "Stripe", "Agora RTC"],
    githubUrl: "https://github.com/zour-yu/ds-project",
  },
  {
    id: "thriftsl",
    name: "ThriftSL AI Commerce",
    year: "Apr 2026",
    role: "Backend Developer",
    category: "fullstack",
    summary:
      "Second-hand marketplace backend using Gemini AI to tag listings and extract product descriptions from uploads. Handles Cloudinary image storage, MongoDB session persistence, and Mailjet order emails.",
    tags: ["Node.js", "Express", "MongoDB", "Gemini AI", "Cloudinary", "Mailjet"],
    githubUrl: "https://github.com/zour-yu/ThriftSL-backend",
  },
];

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="py-24 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2.5">
            <div className="font-mono text-xs text-cyan-400 tracking-wider uppercase">
              01 / Projects
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Projects
            </h2>
            <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
              Open-source tools, backend services, and full-stack applications from{" "}
              <a
                href="https://github.com/zour-yu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-cyan-400 hover:decoration-cyan-400 transition-colors"
              >
                @zour-yu
              </a>
              .
            </p>
          </div>

          <a
            href="https://github.com/zour-yu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800 px-3.5 py-2 rounded-none hover:border-zinc-700 transition-colors w-fit"
          >
            <GithubIcon className="h-4 w-4" />
            <span>github.com/zour-yu</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-3 border-b border-zinc-800/60">
          {categoryTabs.map((tab) => {
            const count =
              tab.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === tab.id).length;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-none text-xs font-mono transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/40"
                    : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group relative flex flex-col justify-between bg-zinc-900/75 border border-zinc-800/80 rounded-none p-6 sm:p-7 hover:border-zinc-700 transition-colors duration-200 hover:bg-zinc-900/95"
              >
                <div>
                  {/* Header Row: Title, Role/Year, External Links */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 mb-1.5">
                        <span className="text-cyan-400">{project.year}</span>
                        <span>·</span>
                        <span>{project.role}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.name}
                      </h3>
                    </div>

                    {/* External Links */}
                    <div className="flex items-center gap-2 shrink-0">
                      {project.packageUrl && (
                        <a
                          href={project.packageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 rounded-none bg-cyan-950/40 border border-cyan-800/50 hover:border-cyan-500/60 transition-colors"
                        >
                          <span>{project.packageLabel || "Package"}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white rounded-none bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 transition-colors"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                {/* Stack Tags */}
                <div className="pt-4 border-t border-zinc-800/70 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-none bg-zinc-950 border border-zinc-800 px-2.5 py-1 text-[11px] font-mono text-zinc-300 group-hover:border-zinc-700 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
export default ProjectGrid;
