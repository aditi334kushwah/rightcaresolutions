"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "../FadeIn";

const reasons = [
  {
    num: "01",
    title: "Right Advice, Not Just a Sale",
    description:
      "We suggest only what your business needs, so you never pay for extras you won't use.",
    side: "left" as const,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="m16 12-4-4-4 4M12 16V8" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Clear, Fixed Pricing",
    description:
      "You know the full cost before we start. No hidden charges, no surprise invoices.",
    side: "right" as const,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Dedicated Support",
    description:
      "A real person answers your queries, during the project and long after launch.",
    side: "left" as const,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "You Own Everything",
    description:
      "Complete source code, design files, and content belong to you on delivery.",
    side: "right" as const,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

function RevealCard({
  item,
  index,
}: {
  item: (typeof reasons)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLeft = item.side === "left";

  return (
    <div
      ref={ref}
      className="relative grid items-center md:grid-cols-2 md:gap-16"
    >
      {/* Curved S-Bend SVG Connector (Desktop) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 48"
        fill="none"
        className={`pointer-events-none absolute top-1/2 z-10 hidden h-12 w-20 -translate-y-1/2 transition-opacity duration-700 md:block ${
          visible ? "opacity-100" : "opacity-0"
        } ${isLeft ? "right-1/2" : "left-1/2"}`}
      >
        {isLeft ? (
          <>
            <path
              d="M 80 24 C 55 24, 52 40, 28 40 C 14 40, 8 28, 2 24"
              stroke="#C8508E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="78" cy="24" r="3.5" fill="#762056" />
            <circle cx="4" cy="24" r="3" fill="#FF8A5B" />
          </>
        ) : (
          <>
            <path
              d="M 0 24 C 25 24, 28 8, 52 8 C 66 8, 72 20, 78 24"
              stroke="#C8508E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="2" cy="24" r="3.5" fill="#762056" />
            <circle cx="76" cy="24" r="3" fill="#FF8A5B" />
          </>
        )}
      </svg>

      {/* Card */}
      <div
        style={{ transitionDelay: `${index * 80}ms` }}
        className={`transition-all duration-700 ease-out ${
          isLeft ? "md:col-start-1" : "md:col-start-2"
        } ${
          visible
            ? "opacity-100 translate-y-0 translate-x-0"
            : isLeft
            ? "opacity-0 translate-y-6 md:-translate-x-8"
            : "opacity-0 translate-y-6 md:translate-x-8"
        }`}
      >
        <div className="group relative overflow-hidden rounded-2xl border border-[#F6DCE4] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8508E] hover:shadow-xl dark:border-[#3A1230] dark:bg-[#3A1230]/55 dark:hover:border-[#FF8A5B]">
          {/* Subtle left accent bar */}
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#762056] via-[#C8508E] to-[#FF8A5B] opacity-70 transition-opacity group-hover:opacity-100" />

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-[#762056] transition-colors group-hover:bg-[#762056] group-hover:text-white dark:bg-[#14080E] dark:text-[#FF8A5B]">
              {item.icon}
            </div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C8508E] dark:text-[#FF8A5B]">
              {item.num}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-bold text-[#14080E] dark:text-white">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85">
            {item.description}
          </p>

          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#762056] transition-all group-hover:translate-x-1 group-hover:text-[#C8508E] dark:text-[#FF8A5B]"
          >
            Learn More <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F6DCE4]/35 py-14 dark:bg-[#14080E] sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
              WHAT SETS US APART
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              Built on trust. Delivered with care.
            </h2>
          </div>
        </FadeIn>

        {/* Central Branching Timeline */}
        <div className="relative mt-16">
          {/* Central Vertical Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-1/2 top-4 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#762056]/40 via-[#C8508E] to-[#FF8A5B] md:block"
          />

          <div className="space-y-8 md:space-y-12">
            {reasons.map((item, idx) => (
              <RevealCard key={item.num} item={item} index={idx} />
            ))}
          </div>

          {/* Glowing Bottom Anchor Node (Desktop) */}
          <div className="mt-10 hidden justify-center md:flex">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute h-8 w-8 animate-ping rounded-full bg-[#FF8A5B]/35" />
              <span className="relative h-4 w-4 rounded-full bg-gradient-to-br from-[#762056] to-[#FF8A5B] shadow-md ring-4 ring-[#F6DCE4] dark:ring-[#3A1230]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
