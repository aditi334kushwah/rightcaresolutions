import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/home/PricingSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

const includedAlways = [
  {
    title: "100% Source Code Ownership",
    desc: "You own the complete codebase, design assets, and content on final delivery.",
  },
  {
    title: "Mobile-First & Fast",
    desc: "Every website and app is tested across mobile, tablet, and desktop screens.",
  },
  {
    title: "Fixed-Price Contract",
    desc: "Clear scope and timeline in writing before we start—zero surprise invoices.",
  },
  {
    title: "Dedicated Post-Launch Care",
    desc: "Free support period included with every package, plus optional extended care plans.",
  },
];

export default function PackagesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (Clean Solid Background, Left Visual + Right Content) */}
        <section className="relative overflow-hidden bg-[#FDFBFC] py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Technical Visual + Floating Cards */}
            <div className="lg:col-span-6">
              <FadeIn direction="left">
                <div className="relative mx-auto max-w-md py-4">
                  {/* Soft Arch Backdrop */}
                  <div className="relative h-80 w-full overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-[#F6DCE4] bg-gradient-to-b from-[#FF8A5B]/25 via-[#F6DCE4]/60 to-white shadow-xl dark:border-[#3A1230] dark:from-[#762056]/40 dark:to-[#14080E]">
                    <Image
                      src="/package_hero.png"
                      alt="Right Care Solutions Technical Packages"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Floating Card 1: Top Left */}
                  <div className="animate-float-slow absolute -left-3 top-12 rounded-2xl border border-[#F6DCE4] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-[#3A1230] dark:bg-[#14080E]/95">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#C8508E]">
                      Fixed Pricing
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-[#14080E] dark:text-white">
                      100% Ownership
                    </div>
                  </div>

                  {/* Floating Card 2: Bottom Right Bar Chart */}
                  <div
                    style={{ animationDelay: "1s" }}
                    className="animate-float-slow absolute -bottom-3 -right-2 rounded-2xl border border-[#F6DCE4] bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-[#3A1230] dark:bg-[#14080E]/95"
                  >
                    <div className="text-[11px] font-bold text-[#762056] dark:text-[#FF8A5B]">
                      Built for Growth
                    </div>
                    <div className="mt-2 flex items-end gap-1.5">
                      <span className="h-3 w-2 rounded-t bg-[#F6DCE4]" />
                      <span className="h-5 w-2 rounded-t bg-[#C8508E]/60" />
                      <span className="h-4 w-2 rounded-t bg-[#C8508E]" />
                      <span className="h-7 w-2 rounded-t bg-[#762056]" />
                      <span className="h-6 w-2 rounded-t bg-[#FF8A5B]" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6">
              <FadeIn direction="right">
                <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#762056] dark:text-[#FF8A5B]">
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>{" "}
                  <span className="mx-1.5 text-slate-400">/</span>
                  <span>Packages</span>
                </nav>

                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Smart Packages.{" "}
                  <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                    Real Impact.
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                  Compare our fixed-price Website, Software, and SEO packages.
                  Every plan includes clear deliverables, zero hidden charges,
                  and 100% source code ownership on delivery.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-[#762056] dark:text-[#FF8A5B] sm:text-sm">
                  <span>✓ Fixed-Price Contracts</span>
                  <span>✓ Dedicated Support</span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#packages"
                    className="rounded-xl bg-[#FF8A5B] px-6 py-3 text-sm font-bold text-[#14080E] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C8508E] hover:text-white"
                  >
                    Compare Packages
                  </a>
                  <Link
                    href="/contact"
                    className="rounded-xl bg-[#762056] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3A1230]"
                  >
                    Get Started →
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Package Selector Helper Section */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  HOW TO CHOOSE
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Which package fits your goal?
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  goal: "Starting a new business?",
                  pick: "Basic Website · ₹25,000",
                  desc: "Ideal if you need 5 clean, mobile-friendly pages with a contact form and WhatsApp button.",
                },
                {
                  goal: "Growing & need leads?",
                  pick: "Standard Website · ₹50,000",
                  desc: "Best for businesses wanting a full CMS, advanced SEO, analytics, and CRM lead capture.",
                },
                {
                  goal: "Selling online or custom workflow?",
                  pick: "Dynamic / Custom Software",
                  desc: "Built for e-commerce stores, booking systems, admin dashboards, or multi-role portals.",
                },
              ].map((item, idx) => (
                <FadeIn key={item.pick} delayMs={idx * 80}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#F6DCE4] bg-[#F6DCE4]/25 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C8508E]">
                        {item.goal}
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                        {item.pick}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                        {item.desc}
                      </p>
                    </div>
                    <a
                      href="#packages"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#14080E] hover:text-[#762056] dark:text-white dark:hover:text-[#FF8A5B]"
                    >
                      View Details →
                    </a>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Pricing Section */}
        <PricingSection />

        {/* Included in Every Package */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  EVERY PACKAGE INCLUDES
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Built-in peace of mind.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {includedAlways.map((item, idx) => (
                <FadeIn key={item.title} delayMs={idx * 70}>
                  <div className="h-full rounded-2xl border border-[#F6DCE4] bg-[#F6DCE4]/25 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <span className="text-xs font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#14080E] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqAccordion />
      </main>
    </div>
  );
}
