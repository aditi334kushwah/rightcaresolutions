"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    badge: "WHO WE ARE",
    title: "About",
    highlight: "Right Care Solutions",
    description:
      "A software and IT company built on one simple idea: technology should be reliable, honest, and made with care.",
    primaryCta: { label: "Get a Free Quote →", href: "/contact" },
    secondaryCta: { label: "Explore Services", href: "/services" },
    visualType: "circle" as const,
  },
  {
    badge: "OUR PROMISE",
    title: "Fixed Pricing.",
    highlight: "Full Ownership.",
    description:
      "You know the exact cost before we start. Complete source code, design files, and content belong to you on delivery—with zero hidden charges.",
    primaryCta: { label: "View Packages →", href: "/packages" },
    secondaryCta: { label: "Talk to Us", href: "/contact" },
    visualType: "card" as const,
  },
  {
    badge: "CARE AFTER LAUNCH",
    title: "Built Around",
    highlight: "Your Growth",
    description:
      "Delivery is just the beginning. We train your team, keep your systems fast, and answer the phone whenever you need us.",
    primaryCta: { label: "Start a Project →", href: "/contact" },
    secondaryCta: { label: "Our Clients", href: "/clients" },
    visualType: "arch" as const,
  },
  {
    badge: "DIRECT ACCESS",
    title: "Talk Directly to",
    highlight: "The Builders",
    description:
      "No sales middlemen or confusing jargon. You speak directly with the engineers and designers building your product.",
    primaryCta: { label: "Meet Us →", href: "/contact" },
    secondaryCta: { label: "View Packages", href: "/packages" },
    visualType: "circle" as const,
  },
  {
    badge: "TRUSTED PARTNERS",
    title: "Serving Businesses &",
    highlight: "Local Government",
    description:
      "From startups and clinics to Nagar Panchayats, we deliver dependable websites, portals, and digital systems.",
    primaryCta: { label: "See Clients →", href: "/clients" },
    secondaryCta: { label: "Get a Quote", href: "/contact" },
    visualType: "card" as const,
  },
];

export function AboutHeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden py-14 sm:py-16">
      {/* Background Image + Soft Overlay */}
      <Image
        src="/about-hero.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="object-cover opacity-15 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-white/95 via-[#FDFBFC]/90 to-[#F6DCE4]/80 dark:from-[#14080E]/95 dark:via-[#14080E]/90 dark:to-[#3A1230]/85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-6">

            <span className="mt-4 inline-block rounded-full bg-[#F6DCE4] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
              {slide.badge}
            </span>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              {slide.title}{" "}
              <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                {slide.highlight}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
              {slide.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={slide.primaryCta.href}
                className="rounded-full bg-[#762056] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3A1230]"
              >
                {slide.primaryCta.label}
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="rounded-full border border-[#C8508E]/40 bg-white px-6 py-3 text-sm font-semibold text-[#14080E] transition-colors hover:bg-[#F6DCE4]/50 dark:border-[#762056] dark:bg-[#3A1230] dark:text-white"
              >
                {slide.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Right Visual (Different Design per Slide) */}
          <div className="lg:col-span-6">
            {slide.visualType === "circle" && (
              <div className="relative mx-auto flex max-w-md items-center justify-center py-4">
                <div className="relative h-72 w-72 overflow-hidden rounded-full border-8 border-[#F6DCE4] bg-gradient-to-br from-[#762056] via-[#C8508E] to-[#FF8A5B] shadow-2xl dark:border-[#3A1230] sm:h-80 sm:w-80">
                  <Image
                    src="/hero-visual.png"
                    alt="About Right Care Solutions"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="animate-float-slow absolute -left-2 top-8 rounded-2xl border border-[#F6DCE4] bg-white px-4 py-2.5 shadow-lg dark:border-[#762056]/40 dark:bg-[#14080E]">
                  <div className="text-lg font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                    100%
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-[#F6DCE4]/75">
                    Code Ownership
                  </div>
                </div>
                <div className="animate-float-slow absolute -right-2 bottom-8 rounded-2xl border border-[#F6DCE4] bg-white px-4 py-2.5 shadow-lg dark:border-[#762056]/40 dark:bg-[#14080E]">
                  <div className="text-lg font-extrabold text-[#C8508E]">
                    24 hrs
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-[#F6DCE4]/75">
                    Response Time
                  </div>
                </div>
              </div>
            )}

            {slide.visualType === "card" && (
              <div className="mx-auto max-w-md rounded-3xl border border-[#762056]/40 bg-gradient-to-br from-[#14080E] via-[#3A1230] to-[#762056] p-7 text-white shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FF8A5B] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#14080E]">
                    0% Hidden Charges
                  </span>
                  <span className="text-xs font-semibold text-[#F6DCE4]/80">
                    Fixed-Price Guarantee
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold">
                  Everything You Need. Nothing You Don&apos;t.
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-[#F6DCE4]/90">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#FF8A5B]">✓</span> Written scope &amp; timeline
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#FF8A5B]">✓</span> Full source code &amp; design files
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#FF8A5B]">✓</span> Direct developer communication
                  </li>
                </ul>
              </div>
            )}

            {slide.visualType === "arch" && (
              <div className="relative mx-auto max-w-md rounded-3xl border border-[#F6DCE4] bg-gradient-to-br from-[#F6DCE4]/70 via-white to-[#FFE8DF]/70 p-7 shadow-xl dark:border-[#3A1230] dark:from-[#3A1230] dark:to-[#14080E]">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#14080E]">
                    <div className="text-3xl font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                      50+
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600 dark:text-[#F6DCE4]/80">
                      Projects Delivered
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#14080E]">
                    <div className="text-3xl font-extrabold text-[#C8508E]">
                      40+
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600 dark:text-[#F6DCE4]/80">
                      Happy Clients
                    </div>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-[#762056] p-5 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FF8A5B]">
                    Post-Launch Care
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#F6DCE4]">
                    Free support included with every project + team training on launch.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
            }
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6DCE4] bg-white text-[#762056] shadow-xs transition-colors hover:bg-[#762056] hover:text-white dark:border-[#3A1230] dark:bg-[#14080E] dark:text-[#FF8A5B]"
          >
            ‹
          </button>

          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.badge}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${current === idx
                  ? "w-8 bg-gradient-to-r from-[#762056] to-[#FF8A5B]"
                  : "w-2.5 bg-[#C8508E]/35 hover:bg-[#C8508E]"
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6DCE4] bg-white text-[#762056] shadow-xs transition-colors hover:bg-[#762056] hover:text-white dark:border-[#3A1230] dark:bg-[#14080E] dark:text-[#FF8A5B]"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

