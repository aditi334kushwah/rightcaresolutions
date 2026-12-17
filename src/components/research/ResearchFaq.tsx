"use client";

import { useState } from "react";
import { FadeIn } from "../FadeIn";

const researchFaqs = [
  {
    q: "Is the content original?",
    a: "Yes. Every piece is written from scratch and can be checked with a plagiarism report.",
  },
  {
    q: "Can you write on any topic?",
    a: "We work best on technology, data, education, business, and public-programme topics. If a topic is outside our expertise, we will tell you honestly.",
  },
  {
    q: "How long does it take?",
    a: "Short articles take 2 to 4 days, and detailed reports usually 1 to 3 weeks, depending on scope.",
  },
  {
    q: "Will my data stay confidential?",
    a: "Yes. We keep all topics and data private.",
  },
  {
    q: "Do you help with academic work?",
    a: "We provide guidance, editing, data analysis, and literature support to help you do your own research better. We do not provide work to be submitted as someone else's own.",
  },
];

export function ResearchFaq() {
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
              Research FAQ
            </h2>
          </div>
        </FadeIn>

        <div className="mt-10 space-y-4">
          {researchFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <FadeIn key={item.q} delayMs={idx * 60}>
                <div
                  className={`overflow-hidden border bg-white shadow-sm transition-all duration-300 dark:bg-[#14080E] ${
                    isOpen
                      ? "rounded-3xl border-[#C8508E] shadow-md dark:border-[#FF8A5B]"
                      : "rounded-full border-[#F6DCE4] hover:border-[#C8508E]/60 dark:border-[#3A1230]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#14080E] dark:text-white sm:px-7"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "bg-[#762056] text-white dark:bg-[#FF8A5B] dark:text-[#14080E]"
                          : "bg-[#14080E] text-white dark:bg-[#3A1230] dark:text-[#F6DCE4]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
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

