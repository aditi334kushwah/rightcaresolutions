"use client";

import { useState } from "react";
import { FadeIn } from "../FadeIn";

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "Most projects take between 1 and 4 weeks, depending on the package and content readiness.",
  },
  {
    q: "Will I own the website after it's built?",
    a: "Yes. You receive full ownership of the source code, design, and content.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every package includes free support, and extended plans are available.",
  },
  {
    q: "Can I upgrade my package later?",
    a: "Absolutely. Your website can grow as your business grows.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-grid-pattern py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#762056] dark:text-[#FF8A5B]">
              GOT QUESTIONS?
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-[#F6DCE4]/80 sm:text-base">
              Everything you need to know about our pricing, process, and
              post-launch care.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <FadeIn key={item.q} delayMs={idx * 70}>
                <div
                  className={`overflow-hidden border bg-white shadow-sm transition-all duration-300 dark:bg-[#14080E] ${
                    isOpen
                      ? "rounded-3xl border-[#C8508E] shadow-md dark:border-[#FF8A5B]"
                      : "rounded-full border-[#F6DCE4] hover:border-[#C8508E]/60 hover:shadow dark:border-[#3A1230]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#14080E] transition-colors dark:text-white sm:px-7 sm:py-4.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#762056]"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "bg-[#762056] text-white rotate-180 dark:bg-[#FF8A5B] dark:text-[#14080E]"
                          : "bg-[#14080E] text-white dark:bg-[#3A1230] dark:text-[#F6DCE4]"
                      }`}
                    >
                      {isOpen ? (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path d="M5 12h14" />
                        </svg>
                      ) : (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F6DCE4]/60 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-600 dark:border-[#3A1230] dark:text-[#F6DCE4]/85 sm:px-7">
                      {item.a}
                    </div>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
