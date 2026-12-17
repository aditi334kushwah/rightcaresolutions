"use client";

import { useState } from "react";
import { FadeIn } from "../FadeIn";

type TechCategory = "All Technologies" | "Frontend & State" | "Backend & APIs" | "Cloud & CMS";

interface TechItem {
  name: string;
  category: Exclude<TechCategory, "All Technologies">;
  color: string;
  icon: React.ReactNode;
}

const techItems: TechItem[] = [
  {
    name: "React.js",
    category: "Frontend & State",
    color: "text-cyan-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    category: "Frontend & State",
    color: "text-white",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.6 14.5L9.8 8.9v6.6H8.4V7.5h1.5l5.9 7.8V7.5h1.4v9Z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "Frontend & State",
    color: "text-blue-400",
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-[11px] font-extrabold text-white">
        TS
      </div>
    ),
  },
  {
    name: "JavaScript",
    category: "Frontend & State",
    color: "text-amber-400",
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-400 text-[11px] font-extrabold text-slate-950">
        JS
      </div>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Frontend & State",
    color: "text-sky-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.83 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.17 14.46 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.83 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.17 9.46 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: "TanStack Query",
    category: "Frontend & State",
    color: "text-rose-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C9.5 6 7 8.5 7 13a5 5 0 0 0 10 0c0-2.5-1.2-4.5-2.5-6.2-.3 1.5-1.2 2.2-2 2.2 0-2.5-.5-5-.5-7Z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    category: "Backend & APIs",
    color: "text-emerald-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
        <path d="M9.5 14.5c0 1 .9 1.5 2.5 1.5s2.5-.5 2.5-1.5c0-2-5-1-5-3 0-1 .9-1.5 2.5-1.5s2.5.5 2.5 1.5" />
      </svg>
    ),
  },
  {
    name: "NestJS",
    category: "Backend & APIs",
    color: "text-rose-500",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3c4.97 0 9 3.58 9 8 0 3.08-1.95 5.75-4.8 7.1-.7.33-1.45.55-2.2.67V15.5c1.6-.6 2.8-2.05 2.8-3.8 0-2.2-1.8-4-4-4s-4 1.8-4 4c0 1.75 1.2 3.2 2.8 3.8v3.27c-.75-.12-1.5-.34-2.2-.67C6.95 16.75 5 14.08 5 11c0-4.42 4.03-8 7-8Z" />
      </svg>
    ),
  },
  {
    name: "Python",
    category: "Backend & APIs",
    color: "text-yellow-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3c-3 0-4 1.3-4 3v2h5v1H7c-2 0-3 1.3-3 3.5S5 16 7 16h2v-2c0-1.5 1.2-2.5 3-2.5h4c1.7 0 3-1 3-2.5V6c0-1.7-1.3-3-4-3h-3Z" />
        <path d="M12 21c3 0 4-1.3 4-3v-2h-5v-1h6c2 0 3-1.3 3-3.5S19 8 17 8h-2v2c0 1.5-1.2 2.5-3 2.5H8c-1.7 0-3 1-3 2.5v3c0 1.7 1.3 3 4 3h3Z" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    category: "Backend & APIs",
    color: "text-teal-400",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.5v-4.2H8.2L13.1 6.5v4.2h2.7l-4.9 5.8Z" />
      </svg>
    ),
  },
  {
    name: "WordPress",
    category: "Cloud & CMS",
    color: "text-sky-300",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M6.5 9.5 9.5 17l2.5-6.5L14.5 17l3-7.5" />
      </svg>
    ),
  },
  {
    name: "Cloud Hosting",
    category: "Cloud & CMS",
    color: "text-[#FF8A5B]",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
];

const categories: TechCategory[] = [
  "All Technologies",
  "Frontend & State",
  "Backend & APIs",
  "Cloud & CMS",
];

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All Technologies");

  const filtered =
    activeCategory === "All Technologies"
      ? techItems
      : techItems.filter((item) => item.category === activeCategory);

  return (
    <section className="relative overflow-hidden bg-[#14080E] py-20 text-white sm:py-24">
      {/* Ambient Midnight Rose Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#762056]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#FF8A5B]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF8A5B]">
              TECH STACK
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Modern tools that grow with your business.
            </h2>
            <p className="mt-3 text-sm text-[#F6DCE4]/75 sm:text-base">
              Battle-tested frameworks, fast APIs, and scalable cloud infrastructure.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A5B] ${isActive
                      ? "border-[#FF8A5B] bg-[#762056] text-white shadow-md"
                      : "border-[#3A1230] bg-[#3A1230]/50 text-[#F6DCE4]/80 hover:border-[#C8508E] hover:text-white"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Dark Showcase Panel */}
        <div className="mt-12 rounded-3xl border border-[#3A1230] bg-[#1C0B14]/90 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {filtered.map((tech, idx) => (
              <FadeIn key={tech.name} delayMs={idx * 40}>
                <div className="group flex flex-col items-center justify-center rounded-2xl border border-[#F6DCE4]/80 bg-white/70 px-4 py-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8A5B] hover:bg-white hover:shadow-xl">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-[#14080E] ring-1 ring-[#762056]/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#3A1230] group-hover:ring-[#FF8A5B]/60 ${tech.color}`}
                  >
                    {tech.icon}
                  </div>
                  <span className="mt-3 text-sm font-bold text-[#14080E] transition-colors group-hover:text-[#762056]">
                    {tech.name}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {tech.category}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

