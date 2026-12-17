"use client";

import { useState } from "react";
import { FadeIn } from "../FadeIn";

type PricingTab = "Website" | "Software" | "SEO";

interface PricingCard {
  name: string;
  price: string;
  period: string;
  badge?: string;
  headerGradient: string;
  priceColor: string;
  buttonGradient: string;
  popular?: boolean;
  features: { text: string; included: boolean }[];
  cta: string;
}

const pricingData: Record<PricingTab, PricingCard[]> = {
  Website: [
    {
      name: "BASIC",
      price: "₹25,000",
      period: "one-time",
      headerGradient: "from-[#3A1230] to-[#762056]",
      priceColor: "text-[#762056]",
      buttonGradient: "from-[#3A1230] to-[#762056]",
      features: [
        { text: "5 custom designed pages", included: true },
        { text: "Mobile responsive design", included: true },
        { text: "Contact form + WhatsApp button", included: true },
        { text: "Basic on-page SEO", included: true },
        { text: "Google Analytics setup", included: true },
        { text: "1 month free support", included: true },
        { text: "Blog / CMS", included: false },
        { text: "E-commerce / payments", included: false },
      ],
      cta: "Get Basic →",
    },
    {
      name: "STANDARD",
      price: "₹50,000",
      period: "one-time",
      badge: "MOST POPULAR",
      popular: true,
      headerGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      priceColor: "text-[#C8508E]",
      buttonGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      features: [
        { text: "Up to 10 custom pages", included: true },
        { text: "Full CMS — edit anything", included: true },
        { text: "Advanced SEO + schema markup", included: true },
        { text: "GA4 + Search Console setup", included: true },
        { text: "Lead capture with CRM", included: true },
        { text: "3 months free support", included: true },
        { text: "Progressive Web App (PWA)", included: true },
        { text: "E-commerce / payments", included: false },
      ],
      cta: "Get Standard →",
    },
    {
      name: "DYNAMIC",
      price: "₹90,000",
      period: "one-time",
      headerGradient: "from-[#C8508E] to-[#FF8A5B]",
      priceColor: "text-[#FF8A5B]",
      buttonGradient: "from-[#C8508E] to-[#FF8A5B]",
      features: [
        { text: "Unlimited pages", included: true },
        { text: "E-commerce + payment gateway", included: true },
        { text: "Booking / appointment system", included: true },
        { text: "Multi-role user accounts", included: true },
        { text: "Admin dashboard", included: true },
        { text: "6 months free support", included: true },
        { text: "Third-party integrations", included: true },
        { text: "Cloud deployment on AWS", included: true },
      ],
      cta: "Get Dynamic →",
    },
  ],
  Software: [
    {
      name: "BASIC",
      price: "₹50,000",
      period: "one-time",
      headerGradient: "from-[#3A1230] to-[#762056]",
      priceColor: "text-[#762056]",
      buttonGradient: "from-[#3A1230] to-[#762056]",
      features: [
        { text: "1 custom software module", included: true },
        { text: "Role-based user access", included: true },
        { text: "Admin panel and dashboard", included: true },
        { text: "Reports and data export", included: true },
        { text: "REST API", included: true },
        { text: "2 months of support", included: true },
        { text: "Multiple modules", included: false },
        { text: "Mobile app", included: false },
      ],
      cta: "Get Basic →",
    },
    {
      name: "PREMIUM",
      price: "₹2,00,000",
      period: "one-time",
      badge: "FULL PLATFORM",
      popular: true,
      headerGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      priceColor: "text-[#C8508E]",
      buttonGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      features: [
        { text: "Multi-module platform", included: true },
        { text: "Multi-role & multi-branch", included: true },
        { text: "Payment gateway integration", included: true },
        { text: "Third-party API integrations", included: true },
        { text: "AWS/GCP cloud deployment", included: true },
        { text: "CI/CD + automated backups", included: true },
        { text: "Security audit + compliance", included: true },
        { text: "6 months dedicated support", included: true },
      ],
      cta: "Get Premium →",
    },
  ],
  SEO: [
    {
      name: "BASIC",
      price: "₹15,000",
      period: "per month · minimum 3 months",
      headerGradient: "from-[#3A1230] to-[#762056]",
      priceColor: "text-[#762056]",
      buttonGradient: "from-[#3A1230] to-[#762056]",
      features: [
        { text: "10 tracked keywords", included: true },
        { text: "Technical SEO audit", included: true },
        { text: "On-page SEO for 10 pages", included: true },
        { text: "Google Business Profile", included: true },
        { text: "5 backlinks per month", included: true },
        { text: "Monthly SEO report", included: true },
        { text: "Blog content writing", included: false },
        { text: "Advanced link building", included: false },
      ],
      cta: "Get Basic →",
    },
    {
      name: "ADVANCED",
      price: "₹35,000",
      period: "per month · minimum 3 months",
      badge: "FOR COMPETITIVE MARKETS",
      popular: true,
      headerGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      priceColor: "text-[#C8508E]",
      buttonGradient: "from-[#762056] via-[#C8508E] to-[#FF8A5B]",
      features: [
        { text: "25+ tracked keywords", included: true },
        { text: "Full technical SEO", included: true },
        { text: "4 SEO blog posts per month", included: true },
        { text: "15+ backlinks per month", included: true },
        { text: "E-commerce and category SEO", included: true },
        { text: "Weekly ranking updates", included: true },
        { text: "Google/Meta Ads", included: false },
        { text: "Social media content", included: false },
      ],
      cta: "Get Advanced →",
    },
  ],
};

const guarantees = [
  "Fixed-price contracts",
  "Detailed scope document before we start",
  "Full source code ownership on delivery",
];

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingTab>("Website");
  const cards = pricingData[activeTab];

  return (
    <section
      id="packages"
      className="bg-[#F6DCE4]/40 py-14 dark:bg-[#3A1230]/40 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
              TRANSPARENT PRICING
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
              Simple pricing. No hidden costs.
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 sm:text-lg">
              Fixed pricing on every project. You know exactly what you&apos;re
              paying before we start.
            </p>

            {/* Toggle / Tabs */}
            <div
              role="tablist"
              aria-label="Pricing categories"
              className="mt-8 inline-flex rounded-full bg-white p-1.5 shadow-sm ring-1 ring-[#F6DCE4] dark:bg-[#14080E] dark:ring-[#3A1230]"
            >
              {(["Website", "Software", "SEO"] as PricingTab[]).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-6 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762056] ${
                      isActive
                        ? "bg-gradient-to-r from-[#762056] to-[#C8508E] text-white shadow-sm"
                        : "text-slate-600 hover:text-[#14080E] dark:text-[#F6DCE4]/80 dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Pricing Cards */}
        <div
          className={`mt-16 grid gap-8 ${
            cards.length === 2
              ? "mx-auto max-w-4xl md:grid-cols-2"
              : "lg:grid-cols-3"
          } items-stretch`}
        >
          {cards.map((pkg, idx) => (
            <FadeIn key={`${activeTab}-${pkg.name}`} delayMs={idx * 90}>
              <div
                className={`group relative flex h-full flex-col rounded-3xl bg-white pb-8 shadow-md ring-1 ring-[#F6DCE4] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#14080E] dark:ring-[#3A1230] ${
                  pkg.popular ? "lg:-translate-y-3 ring-2 ring-[#C8508E]/50" : ""
                }`}
              >
                {/* Overlapping Circular Price Badge */}
                <div className="absolute -top-9 left-1/2 z-20 flex h-20 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-full border-4 border-[#F6DCE4] bg-white px-2 text-center shadow-lg transition-transform duration-300 group-hover:scale-105 dark:border-[#3A1230] dark:bg-[#14080E]">
                  <span className={`text-sm font-extrabold tracking-tight ${pkg.priceColor}`}>
                    {pkg.price}
                  </span>
                </div>

                {/* Colored Chevron Header */}
                <div
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 84%, 50% 100%, 0 84%)",
                  }}
                  className={`relative overflow-hidden rounded-t-3xl bg-gradient-to-br ${pkg.headerGradient} px-6 pb-10 pt-14 text-center text-white`}
                >
                  {/* Decorative subtle circles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-6 bottom-2 h-16 w-16 rounded-full bg-white/10"
                  />

                  {pkg.badge && (
                    <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      ⚡ {pkg.badge}
                    </span>
                  )}

                  <h3 className="text-2xl font-extrabold tracking-wide text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-white/85">
                    {pkg.period}
                  </p>
                </div>

                {/* Features List */}
                <ul className="mt-4 flex-1 divide-y divide-slate-100 px-6 text-sm dark:divide-[#3A1230]/60">
                  {pkg.features.map((feat, fIdx) => (
                    <li
                      key={feat.text}
                      className={`flex items-center gap-3 px-2 py-3 ${
                        fIdx % 2 === 1
                          ? "rounded-lg bg-[#F6DCE4]/20 dark:bg-[#3A1230]/25"
                          : ""
                      }`}
                    >
                      {feat.included ? (
                        <svg
                          className="h-4 w-4 shrink-0 text-emerald-500"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      ) : (
                        <svg
                          className="h-4 w-4 shrink-0 text-rose-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      )}
                      <span
                        className={
                          feat.included
                            ? "text-[#14080E] dark:text-[#F6DCE4]/90"
                            : "text-slate-400 line-through dark:text-slate-500"
                        }
                      >
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Pill CTA */}
                <div className="mt-7 px-6 text-center">
                  <a
                    href="#contact"
                    className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r ${pkg.buttonGradient} px-8 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762056]`}
                  >
                    {pkg.cta}
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Highlighted Box below cards */}
        <FadeIn delayMs={150}>
          <div className="mt-14 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-[#F6DCE4] dark:bg-[#14080E] dark:ring-[#3A1230] sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <p className="max-w-2xl text-base font-medium text-[#14080E] dark:text-slate-100 sm:text-lg">
                &ldquo;Not sure which package fits you? Tell us your requirements
                and we&apos;ll recommend the right one, with a detailed quote
                within 24 hours.&rdquo;
              </p>
              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-full bg-[#762056] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3A1230]"
                >
                  Get a Custom Quote
                </a>
                <a
                  href="#packages"
                  className="rounded-full border border-[#C8508E]/40 px-6 py-3 text-sm font-semibold text-[#14080E] transition-colors hover:bg-[#F6DCE4]/40 dark:border-[#762056] dark:text-white dark:hover:bg-[#3A1230]"
                >
                  See All Packages
                </a>
              </div>
            </div>

            {/* Guarantee list */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F6DCE4] pt-6 dark:border-[#3A1230]">
              {guarantees.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  <svg
                    className="h-5 w-5 text-[#FF8A5B]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
