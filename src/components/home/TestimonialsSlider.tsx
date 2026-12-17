"use client";

import { FadeIn } from "../FadeIn";

const testimonials = [
  {
    name: "Rajesh Sharma",
    designation: "Founder, Sharma Diagnostics",
    badgeColor: "bg-[#762056]",
    quote:
      "Right Care Solutions built our clinic website and appointment system on time and within our exact budget. Their team still answers every call whenever we need a quick update.",
  },
  {
    name: "Anita Verma",
    designation: "Principal, Vidya Bharti Academy",
    badgeColor: "bg-[#C8508E]",
    quote:
      "We needed a clean, mobile-friendly portal for parents and students. They listened patiently, suggested only what we actually needed, and delivered a rock-solid platform.",
  },
  {
    name: "Vikram Singh",
    designation: "Director, Brij Heritage Crafts",
    badgeColor: "bg-[#FF8A5B]",
    quote:
      "Our online store now runs smoothly with secure payments and easy product management. Clear fixed pricing and full ownership made working with them completely stress-free.",
  },
  {
    name: "Neha Agrawal",
    designation: "Owner, Agrawal Dental Care",
    badgeColor: "bg-[#762056]",
    quote:
      "From local SEO to WhatsApp lead integration, they transformed how patients find us online. Honest advice, zero hidden charges, and genuine care after launch.",
  },
];

export function TestimonialsSlider() {
  return (
    <section
      id="clients"
      className="overflow-hidden bg-[#F6DCE4]/45 py-14 dark:bg-[#3A1230]/40 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
              CLIENT WORDS
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              What our clients say.
            </h2>
          </div>
        </FadeIn>
      </div>

      {/* Continuous Left-to-Right Marquee */}
      <div className="mt-12 overflow-hidden py-4">
        <div className="animate-marquee-ltr items-stretch">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-stretch gap-10 px-5">
              {testimonials.map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="group relative flex w-[320px] shrink-0 flex-col items-center rounded-[2rem] border border-[#F6DCE4] bg-white px-7 pb-8 pt-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-[#762056]/40 dark:bg-[#14080E] sm:w-[360px]"
                >
                  {/* Overlapping Left Quote Badge */}
                  <div
                    className={`absolute -left-5 top-10 flex h-12 w-12 items-center justify-center rounded-full ${item.badgeColor} text-white shadow-md ring-4 ring-[#F6DCE4]/60 transition-transform duration-300 group-hover:scale-110 dark:ring-[#3A1230]`}
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Client Name & Designation */}
                  <h3 className="text-lg font-extrabold text-[#14080E] dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-[#F6DCE4]/70">
                    {item.designation}
                  </p>

                  {/* 5-Star Rating Pill */}
                  <div
                    aria-label="5 out of 5 stars"
                    className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#F6DCE4]/50 px-3.5 py-1 dark:bg-[#3A1230]"
                  >
                    {[...Array(5)].map((_, s) => (
                      <svg
                        key={s}
                        className="h-3.5 w-3.5 text-[#FF8A5B]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-sm">
                    {item.quote}
                  </p>

                  {/* Bottom-Right Quote Watermark */}
                  <svg
                    className="mt-4 ml-auto h-6 w-6 text-[#F6DCE4] dark:text-[#3A1230]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
