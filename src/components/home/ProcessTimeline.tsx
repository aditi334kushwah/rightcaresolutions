"use client";

import { FadeIn } from "../FadeIn";

const steps = [
  {
    num: "1",
    title: "Let's Talk",
    description: "Share your idea, goals, and budget with us.",
    position: "top" as const,
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    num: "2",
    title: "Plan Together",
    description: "We define the scope, timeline, and cost in writing.",
    position: "bottom" as const,
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    num: "3",
    title: "Design & Build",
    description: "You see regular progress and give feedback along the way.",
    position: "top" as const,
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    num: "4",
    title: "Launch & Care",
    description: "We go live, train your team, and keep supporting you.",
    position: "bottom" as const,
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
];

export function ProcessTimeline() {
  return (
    <section className="relative overflow-hidden bg-[#FDFBFC] py-14 dark:bg-[#14080E] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[#C8508E]/40 bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-[#762056] shadow-xs dark:border-[#FF8A5B]/40 dark:bg-[#3A1230] dark:text-[#FF8A5B]">
              OUR PROCESS
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              Great projects start with a good conversation.
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-[#F6DCE4]/80 sm:text-base">
              A transparent, step-by-step journey from your first idea to launch and beyond.
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get Started →
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Desktop Wavy Timeline */}
        <div className="relative mt-16 hidden lg:block">
          {/* Flowing Wavy SVG Curve */}
          <svg
            viewBox="0 0 1200 200"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-44 w-full -translate-y-1/2"
          >
            <defs>
              <linearGradient id="processWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#762056" />
                <stop offset="50%" stopColor="#C8508E" />
                <stop offset="100%" stopColor="#FF8A5B" />
              </linearGradient>
            </defs>
            <path
              d="M 20 110 C 120 165, 210 165, 310 105 C 410 45, 500 45, 600 105 C 700 165, 790 165, 890 105 C 990 45, 1080 45, 1180 95"
              stroke="url(#processWave)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const isTextTop = step.position === "top";
              return (
                <FadeIn key={step.num} delayMs={idx * 110}>
                  <div className="group flex h-[320px] flex-col items-center justify-between text-center">
                    {isTextTop ? (
                      <>
                        {/* Text Block Top */}
                        <div className="relative px-2 pt-2">
                          <span className="pointer-events-none absolute -top-4 right-2 select-none text-7xl font-black text-[#762056]/10 dark:text-[#F6DCE4]/10">
                            {step.num}
                          </span>
                          <h3 className="relative text-lg font-extrabold text-[#14080E] dark:text-white">
                            {step.title}
                          </h3>
                          <p className="relative mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                            {step.description}
                          </p>
                        </div>

                        {/* Icon Box on Wave Bottom */}
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F6DCE4] bg-white text-[#762056] shadow-lg transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:border-[#FF8A5B] group-hover:bg-[#762056] group-hover:text-white dark:border-[#3A1230] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                          {step.icon}
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Icon Box on Wave Top */}
                        <div className="mt-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F6DCE4] bg-white text-[#C8508E] shadow-lg transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:border-[#FF8A5B] group-hover:bg-[#762056] group-hover:text-white dark:border-[#3A1230] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                          {step.icon}
                        </div>

                        {/* Text Block Bottom */}
                        <div className="relative px-2 pb-2">
                          <span className="pointer-events-none absolute -top-8 right-2 select-none text-7xl font-black text-[#762056]/10 dark:text-[#F6DCE4]/10">
                            {step.num}
                          </span>
                          <h3 className="relative text-lg font-extrabold text-[#14080E] dark:text-white">
                            {step.title}
                          </h3>
                          <p className="relative mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                            {step.description}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:hidden">
          {steps.map((step, idx) => (
            <FadeIn key={step.num} delayMs={idx * 80}>
              <div className="relative flex items-start gap-4 rounded-2xl border border-[#F6DCE4] bg-white p-6 shadow-sm dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/60 text-[#762056] dark:bg-[#14080E] dark:text-[#FF8A5B]">
                  {step.icon}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8508E]">
                    Step {step.num}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-[#14080E] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

