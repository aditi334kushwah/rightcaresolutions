"use client";

import { FadeIn } from "../FadeIn";

const partners = [
  {
    id: "PARTNER 01",
    name: "Nagar Panchayat Chhata",
    category: "Local Government",
    href: "https://www.npchhata.com/",
  },
  {
    id: "PARTNER 02",
    name: "Nagar Panchayat Raya",
    category: "Local Government",
    href: "https://www.npraya.org/",
  },
  {
    id: "PARTNER 03",
    name: "Nagar Panchayat Jyoti Khudia",
    category: "Local Government",
    href: "https://example-jyotikhudia.gov.in/",
  },
  {
    id: "PARTNER 04",
    name: "Nagar Palika Parishad Manpuri",
    category: "Local Government",
    href: "https://www.nppmainpuri.org/",
  },
  {
    id: "PARTNER 05",
    name: "Nagar Palika Parishad Etah",
    category: "Local Government",
    href: "https://www.nppetah.in/",
  },
  {
    id: "PARTNER 06",
    name: "Nagar Panchayat Aminagar Sarai , Baghpat",
    category: "Local Government",
    href: "https://www.npaminagarsarai.in/",
  },

];

export function TrustedGovernmentClients() {
  return (
    <section
      aria-label="Our Trusted Government Clients"
      className="relative overflow-hidden bg-gradient-to-b from-[#F6DCE4]/45 via-white to-[#F6DCE4]/35 py-14 dark:from-[#3A1230]/50 dark:via-[#14080E] dark:to-[#3A1230]/30 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C8508E]/30 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#762056] shadow-sm dark:border-[#FF8A5B]/30 dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                <svg
                  className="h-3.5 w-3.5 text-[#C8508E] dark:text-[#FF8A5B]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z" />
                </svg>
                TRUSTED PARTNERS
              </span>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl lg:leading-tight">
                Our{" "}
                <span className="animate-text-gradient bg-gradient-to-r from-[#762056] via-[#FF8A5B] to-[#C8508E] bg-clip-text text-transparent">
                  Trusted
                  <br className="hidden sm:inline" /> Government Clients
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-[#F6DCE4]/80">
                Building better learning and stronger communities through
                trusted partnerships.
              </p>
            </div>

            {/* 03 FEATURED PARTNERS Badge */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#F6DCE4] bg-white px-5 py-3.5 shadow-sm dark:border-[#762056]/40 dark:bg-[#3A1230]/80">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-[#762056] dark:bg-[#14080E] dark:text-[#FF8A5B]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-extrabold text-[#14080E] dark:text-white">
                  06
                </span>
                <span className="text-[11px] font-bold uppercase leading-tight tracking-wider text-slate-500 dark:text-[#F6DCE4]/70">
                  FEATURED
                  <br />
                  PARTNERS
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 3 Partner Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {partners.map((partner, idx) => (
            <FadeIn key={partner.id} delayMs={idx * 100}>
              <div className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#C8508E]/25 bg-gradient-to-r from-[#F6DCE4]/85 via-[#FDF2F6] to-[#FFE6DB]/85 p-5 text-[#14080E] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8508E] hover:shadow-lg dark:border-[#762056]/40 dark:from-[#3A1230]/80 dark:via-[#531943]/70 dark:to-[#762056]/60 dark:text-white">
                <div className="flex items-center gap-4">
                  {/* Emblem Icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C8508E]/25 bg-white/80 text-[#762056] shadow-xs transition-colors group-hover:bg-[#762056] group-hover:text-white dark:border-[#762056]/50 dark:bg-[#14080E]/60 dark:text-[#FF8A5B] dark:group-hover:bg-[#FF8A5B] dark:group-hover:text-[#14080E]">
                    <svg
                      className="h-8 w-8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v10M8 10c1.5 1.5 2.5 2 4 2s2.5-.5 4-2M9 17h6" />
                    </svg>
                  </div>

                  <div>
                    <span className="inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#762056] shadow-xs dark:bg-[#14080E]/60 dark:text-[#FF8A5B]">
                      {partner.id}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-dark-500 dark:text-white">
                      {partner.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#F6DCE4]/85">
                      <svg
                        className="h-3.5 w-3.5 text-[#C8508E]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" />
                      </svg>
                      {partner.category}
                    </p>
                  </div>
                </div>

                <a
                  href={partner.href}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8508E]/35 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#762056] shadow-xs transition-all group-hover:border-[#762056] group-hover:bg-[#762056] group-hover:text-white dark:border-[#FF8A5B]/40 dark:bg-[#14080E]/60 dark:text-[#FF8A5B] dark:group-hover:bg-[#FF8A5B] dark:group-hover:text-[#14080E]"
                >
                  Visit
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delayMs={250}>
          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-[#F6DCE4]/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8A5B]" />
            <span>Trusted partnerships, growing stronger together</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

