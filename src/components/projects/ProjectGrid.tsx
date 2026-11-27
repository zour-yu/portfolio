"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Calendar,
  UserCheck,
  Activity,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

type ProjectCategory = "all" | "ai-devtools" | "fullstack" | "games";

interface Project {
  id: string;
  name: string;
  year: string;
  role: string;
  category: Exclude<ProjectCategory, "all">;
  architectureSummary: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  liveUrl?: string;
  packageUrl?: string;
  packageLabel?: string;
  githubUrl: string;
  featured?: boolean;
  featuredLabel?: string;
}

const categoryTabs: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ai-devtools", label: "AI & DevTools" },
  { id: "fullstack", label: "Full-Stack & Microservices" },
  { id: "games", label: "Games & Creative Tech" },
];

const projects: Project[] = [
  {
    id: "siftbench",
    name: "SiftBench",
    year: "2026, Nov",
    role: "Creator & Lead Developer",
    category: "ai-devtools",
    featured: true,
    featuredLabel: "Featured AI Eval CLI",
    architectureSummary:
      "Automated CLI prompt and RAG regression testing framework combining microsecond-accurate latency measurements and deterministic assertion checks with structured LLM-as-a-Judge faithfulness grading (1–5 scale) powered by Google Gemini. Built with Jinja2 StrictUndefined templating, Rich terminal tables, JSON exports, and strict CI/CD exit codes.",
    metrics: [
      { label: "Evaluation", value: "LLM-as-a-Judge" },
      { label: "CLI & Schema", value: "Typer & Pydantic" },
      { label: "CI/CD Ready", value: "Exit Codes & JSON" },
    ],
    tags: [
      "Python",
      "Google Gemini",
      "Typer",
      "Pydantic",
      "Jinja2",
      "Rich",
      "PyYAML",
      "Pytest",
    ],
    githubUrl: "https://github.com/zour-yu/siftbench",
  },
  {
    id: "cloudops-agent",
    name: "CloudOps-Agent",
    year: "2026, Nov",
    role: "Creator & AI/Backend Engineer",
    category: "ai-devtools",
    featured: true,
    featuredLabel: "Featured Agentic Service",
    architectureSummary:
      "Agentic AI log triage and service health monitoring system driven by a Gemini Interactions API tool-calling loop with endpoint health checks and log error parsing. Served via FastAPI behind an Nginx reverse proxy in a non-root multi-stage Docker container with GitHub Actions CI/CD, Ruff linting, and mocked Pytest suites.",
    metrics: [
      { label: "Runtime", value: "FastAPI & Gemini" },
      { label: "Infra", value: "Docker + Nginx" },
      { label: "Quality", value: "CI/CD & Pytest" },
    ],
    tags: [
      "Python",
      "FastAPI",
      "Gemini AI",
      "Docker",
      "Nginx",
      "Pydantic",
      "HTTPX",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/zour-yu/CloudOps-Agent",
  },
  {
    id: "adminkit",
    name: "AdminKit",
    year: "2026, Nov",
    role: "Core Author & Architect",
    category: "ai-devtools",
    featured: true,
    featuredLabel: "Published npm Tooling",
    architectureSummary:
      "An instant, declarative, API-driven admin dashboard studio generated from OpenAPI 3.0/3.1 backend specifications and consolidated into the unified admin-kit-yu package (v0.3.1). Built as a Turborepo monorepo featuring Gemini AI workflow synthesis, a zero-eval AST expression evaluator, RBAC security, schema diff/doctor diagnostics, and Express & FastAPI adapters.",
    metrics: [
      { label: "Package", value: "admin-kit-yu v0.3.1" },
      { label: "Spec Standard", value: "OpenAPI 3.0 / 3.1" },
      { label: "Intelligence", value: "Gemini AI & AST" },
    ],
    tags: [
      "TypeScript",
      "Turborepo",
      "OpenAPI",
      "Gemini AI",
      "React",
      "Express",
      "FastAPI",
      "AST Parser",
    ],
    packageUrl: "https://www.npmjs.com/package/admin-kit-yu",
    packageLabel: "npm",
    githubUrl: "https://github.com/zour-yu/admin-kit",
  },
  {
    id: "wildguard",
    name: "WildGuard",
    year: "2026, Oct",
    role: "Full Stack Developer",
    category: "fullstack",
    architectureSummary:
      "A real-time wildlife tracking and incident response system combining Leaflet geospatial mapping with WebSocket bi-directional streaming. Supported by an Express/Node.js backend, MongoDB telemetry indexing, and Cloudinary media processing.",
    metrics: [
      { label: "Realtime", value: "Socket.io" },
      { label: "Mapping", value: "Leaflet Geo" },
      { label: "Storage", value: "MongoDB" },
    ],
    tags: [
      "React",
      "Node.js",
      "Socket.io",
      "Leaflet",
      "MongoDB",
      "Cloudinary",
    ],
    liveUrl: "https://github.com/zour-yu/WildGuard-frontend",
    githubUrl: "https://github.com/zour-yu/WildGuard-frontend",
  },
  {
    id: "justicenow",
    name: "JusticeNow",
    year: "2026, Oct",
    role: "Full Stack Engineer",
    category: "fullstack",
    architectureSummary:
      "An enterprise-grade incident reporting and legal assistance platform powered by a modular Nest.js microservice architecture with JWT and Passport Google OAuth2. Features a reactive mobile frontend with Zustand state management and Firebase push notifications.",
    metrics: [
      { label: "Framework", value: "Nest.js Modular" },
      { label: "Security", value: "OAuth2 & JWT" },
      { label: "Database", value: "Mongoose ODM" },
    ],
    tags: [
      "TypeScript",
      "Nest.js",
      "React Native",
      "MongoDB",
      "Passport OAuth",
      "Firebase",
    ],
    liveUrl: "https://github.com/zour-yu/JusticeNow-backend",
    githubUrl: "https://github.com/zour-yu/JusticeNow-backend",
  },
  {
    id: "minishootergame",
    name: "MiniShooterGame",
    year: "2026, Oct",
    role: "Gameplay & Systems Developer",
    category: "games",
    architectureSummary:
      "A Unity action shooter engineered in C# with custom ShaderLab and HLSL shaders, enemy AI archetypes, modular combat and weapon systems, and a programmatic character builder. Includes an automated character moveset auditor and Model Context Protocol (MCP) editor tooling.",
    metrics: [
      { label: "Engine", value: "Unity (C#)" },
      { label: "Rendering", value: "ShaderLab & HLSL" },
      { label: "Tooling", value: "MCP & Auditor" },
    ],
    tags: [
      "Unity",
      "C#",
      "ShaderLab",
      "HLSL",
      "Combat Systems",
      "MCP",
    ],
    githubUrl: "https://github.com/zour-yu/MiniShooterGame",
  },
  {
    id: "ds-project",
    name: "Healthcare Microservices",
    year: "2026, Apr",
    role: "Distributed Systems Developer",
    category: "fullstack",
    architectureSummary:
      "A decentralized 7-service healthcare and telemedicine platform isolating Auth, Patient, Doctor, Appointment, Telemedicine, Payment, and Notification domains into containerized service nodes. Integrates Stripe checkout webhooks, Agora/Jitsi video consultations, Twilio/Firebase alerts, and a React 19 + Recharts dashboard.",
    metrics: [
      { label: "Topology", value: "7 Microservices" },
      { label: "Integrations", value: "Stripe & Agora" },
      { label: "Orchestration", value: "Docker Mesh" },
    ],
    tags: [
      "Node.js",
      "Express",
      "React 19",
      "Docker",
      "Stripe",
      "Firebase",
      "Twilio",
      "Recharts",
    ],
    githubUrl: "https://github.com/zour-yu/ds-project",
  },
  {
    id: "thriftsl",
    name: "ThriftSL AI Commerce",
    year: "2026, Apr",
    role: "Backend & AI Developer",
    category: "fullstack",
    architectureSummary:
      "A sustainable circular commerce marketplace backend integrating Google Gemini Generative AI for automated merchandise tagging and description extraction. Implements Cloudinary multipart asset storage, MongoDB session persistence, and Mailjet transactional notifications.",
    metrics: [
      { label: "Generative AI", value: "Gemini API" },
      { label: "Asset CDN", value: "Cloudinary" },
      { label: "Database", value: "MongoDB" },
    ],
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
      "Cloudinary",
      "Mailjet",
    ],
    liveUrl: "https://github.com/zour-yu/ThriftSL-backend",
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
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 text-xs font-mono text-cyan-400">
              <Sparkles className="h-3 w-3" />
              <span>GitHub Repositories & Engineering Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
              Curated from my personal GitHub (@zour-yu) — showcasing AI agents &amp;
              evaluation tooling, full-stack web platforms, microservices, and interactive systems.
            </p>
          </div>

          <a
            href="https://github.com/zour-yu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800/80 px-3.5 py-2 rounded-xl hover:border-zinc-700 transition-all w-fit"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View All GitHub Repositories</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-zinc-800/60">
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                    : "bg-zinc-900/40 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 2-Column Grid with Clean Zinc Card Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`group relative flex flex-col justify-between bg-zinc-900/75 border rounded-xl p-7 hover:border-zinc-700 transition duration-200 hover:bg-zinc-900/95 hover:shadow-[0_0_35px_rgba(6,182,212,0.12)] ${
                  project.featured
                    ? "border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.06)]"
                    : "border-zinc-800/80"
                }`}
              >
                <div>
                  {/* Header Row: Role, Year, External Links */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 bg-cyan-950/70 border border-cyan-500/40 px-2 py-0.5 rounded-md shadow-[0_0_12px_rgba(6,182,212,0.2)]">
                            <Sparkles className="h-3 w-3 text-cyan-400" />
                            {project.featuredLabel || "Featured"}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded-md">
                          <UserCheck className="h-3 w-3" />
                          {project.role}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded-md">
                          <Calendar className="h-3 w-3 text-zinc-400" />
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors pt-2">
                        {project.name}
                      </h3>
                    </div>

                    {/* External Links: Package (optional) & GitHub Repo */}
                    <div className="flex items-center gap-2 shrink-0 pt-1">
                      {project.packageUrl && (
                        <a
                          href={project.packageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 rounded-lg bg-cyan-950/40 border border-cyan-800/50 hover:border-cyan-500/60 transition-all duration-200"
                        >
                          <span>{project.packageLabel || "Package"}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white rounded-lg bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 transition-all duration-200"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub Repo ↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Architecture Summary */}
                  <p className="text-sm text-zinc-300 leading-relaxed mt-2 mb-6">
                    {project.architectureSummary}
                  </p>

                  {/* Technical Depth & Metrics Highlight Card */}
                  <div className="rounded-lg bg-zinc-950/70 border border-zinc-850 p-3.5 mb-6">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 mb-2">
                      <Activity className="h-3 w-3 text-cyan-400" />
                      <span>Technical Architecture Highlights</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono text-sm font-bold text-white">
                            {metric.value}
                          </div>
                          <div className="text-[10px] text-zinc-400">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Core Tech Badges Row */}
                <div className="pt-4 border-t border-zinc-800/70">
                  <div className="text-[10px] font-mono uppercase text-zinc-400 mb-2 tracking-wider">
                    Core Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-zinc-950 border border-zinc-800 px-2.5 py-1 text-[11px] font-mono text-zinc-300 group-hover:border-zinc-700 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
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
