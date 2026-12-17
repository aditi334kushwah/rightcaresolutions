"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number | null;
  display: string;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  {
    target: 50,
    display: "[ ]",
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "Websites, apps & portals",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    target: 40,
    display: "[ ]",
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Businesses & institutions",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    target: 5,
    display: "[ ]",
    suffix: "+",
    label: "Years of Experience",
    sublabel: "Proven digital craft",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    target: 24,
    display: "24",
    suffix: " hrs",
    label: "Response Time",
    sublabel: "Fast, human support",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const startTime = performance.now();

    let frameId: number;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(
        stats.map((s) => (s.target !== null ? Math.round(s.target * eased) : 0))
      );
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <section
      aria-label="Quick stats"
      ref={ref}
      className="relative border-y border-[#F6DCE4] bg-gradient-to-b from-[#F6DCE4]/45 to-[#F6DCE4]/25 py-14 dark:border-[#3A1230] dark:from-[#3A1230]/50 dark:to-[#14080E]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            style={{ transitionDelay: `${idx * 90}ms` }}
            className={`group relative overflow-hidden rounded-2xl border border-[#F6DCE4] bg-white p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C8508E] hover:shadow-lg dark:border-[#3A1230] dark:bg-[#14080E] dark:hover:border-[#FF8A5B] ${
              started ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Top gradient accent bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] opacity-75 transition-opacity group-hover:opacity-100" />

            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6DCE4]/60 text-[#762056] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#762056] group-hover:text-white dark:bg-[#3A1230] dark:text-[#FF8A5B] dark:group-hover:bg-[#FF8A5B] dark:group-hover:text-[#14080E]">
              {stat.icon}
            </div>

            <div className="mt-4 bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
              {started ? counts[idx] : stat.display}
              {stat.suffix}
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#14080E] dark:text-white">
              {stat.label}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-[#F6DCE4]/70">
              {stat.sublabel}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
