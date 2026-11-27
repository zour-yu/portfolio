"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Server,
  Database,
  Bot,
  Smartphone,
} from "lucide-react";

interface SkillItem {
  name: string;
  detail: string;
}

interface TechCategory {
  id: string;
  title: string;
  summary: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const techCategories: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend, Mobile & Games",
    summary: "Web apps, React Native mobile UIs, and Unity gameplay systems.",
    icon: <Smartphone className="h-4 w-4 text-cyan-400" />,
    skills: [
      { name: "React & Next.js", detail: "App Router, SSR, Server Components" },
      { name: "TypeScript", detail: "Strict typing, monorepos, CLI SDKs" },
      { name: "React Native & Expo", detail: "Cross-platform mobile & push alerts" },
      { name: "Tailwind CSS & NativeWind", detail: "Responsive dark UI systems" },
      { name: "TanStack Table & Zod", detail: "Schema-driven tables & validation" },
      { name: "Leaflet & Recharts", detail: "Geospatial maps & telemetry charts" },
      { name: "Zustand", detail: "Client state & persistence" },
      { name: "Unity (C#) & HLSL", detail: "Combat systems, AI, custom shaders" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary: "REST APIs, Python services, microservices, and real-time servers.",
    icon: <Server className="h-4 w-4 text-cyan-400" />,
    skills: [
      { name: "Python & FastAPI", detail: "Async services, OpenAPI adapters, HTTPX" },
      { name: "Node.js & Express", detail: "REST engines & custom middleware" },
      { name: "Nest.js", detail: "Modular APIs, DI, guards, RxJS" },
      { name: "Pydantic & Typer", detail: "Structured schemas & Rich CLIs" },
      { name: "OpenAPI 3.0 / 3.1", detail: "Spec parsing & schema drift checks" },
      { name: "Microservices", detail: "Isolated domain nodes in Docker" },
      { name: "Socket.io & WebSockets", detail: "Live bi-directional event feeds" },
      { name: "Agora RTC & Jitsi", detail: "WebRTC rooms & token auth" },
    ],
  },
  {
    id: "databases-cloud",
    title: "Databases & Infrastructure",
    summary: "Data stores, containers, reverse proxies, and CI/CD pipelines.",
    icon: <Database className="h-4 w-4 text-cyan-400" />,
    skills: [
      { name: "MongoDB & Mongoose", detail: "Document schemas, indexing, aggregations" },
      { name: "PostgreSQL & Drizzle ORM", detail: "Relational schemas & ACID queries" },
      { name: "Docker & Compose", detail: "Multi-stage non-root images & meshes" },
      { name: "Nginx", detail: "Reverse proxy routing to FastAPI" },
      { name: "GitHub Actions & Turborepo", detail: "CI checks, pnpm workspaces, Changesets" },
      { name: "Firebase", detail: "FCM push delivery & Admin SDK" },
      { name: "Cloudinary & Multer", detail: "Multipart uploads & media CDN" },
      { name: "Vercel", detail: "Web deployments & previews" },
    ],
  },
  {
    id: "ai-tools",
    title: "AI, Auth & Testing",
    summary: "LLM tooling, security, payments, and automated test suites.",
    icon: <Bot className="h-4 w-4 text-cyan-400" />,
    skills: [
      { name: "Google Gemini SDK", detail: "Tool-calling loops, structured evals" },
      { name: "LLM & RAG Evaluation", detail: "Latency checks & faithfulness scoring" },
      { name: "Agentic Workflows & MCP", detail: "Log triage & Unity MCP tooling" },
      { name: "OAuth 2.0, JWT & RBAC", detail: "Passport Google OAuth & role gating" },
      { name: "Stripe, Twilio & Mailjet", detail: "Webhooks, SMS, transactional email" },
      { name: "Pytest & Ruff", detail: "Mocked offline unit suites & linting" },
      { name: "Jest & Supertest", detail: "Unit & HTTP integration tests" },
      { name: "Playwright", detail: "End-to-end browser verification" },
    ],
  },
];

export function TechStack() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredCategories =
    activeFilter === "all"
      ? techCategories
      : techCategories.filter((c) => c.id === activeFilter);

  return (
    <section id="stack" className="py-24 relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 space-y-2.5">
          <div className="font-mono text-xs text-cyan-400 tracking-wider uppercase">
            03 / Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Tools &amp; Technologies
          </h2>
          <p className="text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
            Languages, frameworks, and infrastructure I use across projects.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-3 border-b border-zinc-800/60">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-3.5 py-1.5 rounded-none text-xs font-mono transition-colors duration-200 cursor-pointer ${
              activeFilter === "all"
                ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/40"
                : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
            }`}
          >
            All
          </button>
          {techCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-none text-xs font-mono transition-colors duration-200 cursor-pointer ${
                activeFilter === cat.id
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/40"
                  : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* 4 Domain Panels */}
        <div className={`grid grid-cols-1 ${activeFilter === "all" ? "md:grid-cols-2" : "md:grid-cols-1"} gap-6`}>
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-none bg-zinc-900/75 border border-zinc-800/80 p-6 sm:p-7 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-none bg-zinc-950 border border-zinc-800">
                    {category.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
                  {category.summary}
                </p>

                <div className={`grid grid-cols-1 ${activeFilter === "all" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"} gap-2.5`}>
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-none bg-zinc-950/70 border border-zinc-800/80 px-3.5 py-2.5 hover:border-zinc-700 transition-colors"
                    >
                      <div className="text-xs font-semibold text-zinc-100">
                        {skill.name}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                        {skill.detail}
                      </div>
                    </div>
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
export default TechStack;
