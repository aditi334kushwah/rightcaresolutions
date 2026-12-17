import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/home/PricingSection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { TrustedGovernmentClients } from "@/components/home/TrustedGovernmentClients";
import { TechStackSection } from "@/components/home/TechStackSection";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";

const services = [
    {
        title: "Website Design & Development",
        description:
            "Fast, modern, mobile-friendly websites that represent your brand well.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M8 20h8M12 18v2" />
            </svg>
        ),
    },
    {
        title: "Custom Software & Web Apps",
        description:
            "Portals, dashboards, booking and management systems built for your workflow.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
            </svg>
        ),
    },
    {
        title: "E-commerce Solutions",
        description:
            "Online stores with secure payments and easy product management.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="20" r="1" />
                <circle cx="17" cy="20" r="1" />
                <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6" />
            </svg>
        ),
    },
    {
        title: "SEO & Digital Marketing",
        description:
            "Rank higher on Google and bring in customers who are searching for you.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
            </svg>
        ),
    },
    {
        title: "Data Digitization",
        description:
            "Convert paper records into clean, searchable digital data.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M9 13h6M9 17h6" />
            </svg>
        ),
    },
    {
        title: "IT Consulting & Training",
        description:
            "Practical guidance and hands-on training for your team.",
        icon: (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

const whyChooseUs = [
    {
        num: "01",
        title: "Right Advice, Not Just a Sale",
        description:
            "We suggest only what your business needs, so you never pay for extras you won't use.",
    },
    {
        num: "02",
        title: "Clear, Fixed Pricing",
        description:
            "You know the full cost before we start. No hidden charges, no surprise invoices.",
    },
    {
        num: "03",
        title: "Dedicated Support",
        description:
            "A real person answers your queries, during the project and long after launch.",
    },
    {
        num: "04",
        title: "You Own Everything",
        description:
            "Complete source code, design files, and content belong to you on delivery.",
    },
];

const processSteps = [
    {
        step: "Step 1",
        title: "Let's Talk",
        description: "Share your idea, goals, and budget with us.",
    },
    {
        step: "Step 2",
        title: "Plan Together",
        description: "We define the scope, timeline, and cost in writing.",
    },
    {
        step: "Step 3",
        title: "Design & Build",
        description: "You see regular progress and give feedback along the way.",
    },
    {
        step: "Step 4",
        title: "Launch & Care",
        description: "We go live, train your team, and keep supporting you.",
    },
];

const techStack = [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Tailwind CSS",
    "WordPress",
    "Python",
    "Cloud Hosting",
];

export default function HomePage() {
    return (
        <div className="flex min-h-screen flex-col">
            {/* 1. NAVBAR */}
            <Navbar />

            <main className="flex-1">
                {/* 2. HERO */}
                <section
                    id="home"
                    className="bg-grid-pattern relative overflow-hidden py-16 sm:py-24 lg:py-28"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        <div className="lg:col-span-6">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#F6DCE4] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                TECHNOLOGY WITH CARE · [City], India
                            </span>

                            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                                Smart Technology. Right Care.{" "}
                                <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                                    Real Results.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                                Right Care Solutions helps businesses and institutions grow with
                                reliable websites, custom software, and digital services, planned
                                around your goals and delivered with genuine care.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href="#contact"
                                    className="inline-flex items-center justify-center rounded-xl bg-[#762056] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3A1230] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762056] focus-visible:ring-offset-2"
                                >
                                    Get a Free Quote
                                </a>
                                <a
                                    href="#services"
                                    className="inline-flex items-center justify-center rounded-xl border border-[#C8508E]/40 bg-white px-6 py-3.5 text-sm font-semibold text-[#14080E] transition-colors hover:bg-[#F6DCE4]/60 dark:border-[#762056] dark:bg-[#3A1230] dark:text-white dark:hover:bg-[#762056]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762056]"
                                >
                                    Explore Our Services
                                </a>
                            </div>

                            <p className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">
                                Fixed pricing · Full ownership · Support after launch
                            </p>
                        </div>

                        {/* Right side visual: attractive orbital composition with floating analytics cards */}
                        <div className="relative lg:col-span-6">
                            <div className="relative mx-auto flex max-w-lg items-center justify-center py-8">
                                {/* Soft radial glow */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#762056]/25 via-[#C8508E]/25 to-[#FF8A5B]/30 blur-3xl dark:from-[#762056]/40 dark:via-[#C8508E]/30"
                                />

                                {/* Orbital rings */}
                                <div
                                    aria-hidden="true"
                                    className="absolute h-80 w-80 rounded-full border border-[#C8508E]/25 sm:h-96 sm:w-96"
                                />
                                <div
                                    aria-hidden="true"
                                    className="animate-float-slow absolute h-64 w-64 rounded-full border border-dashed border-[#FF8A5B]/35 sm:h-80 sm:w-80"
                                />

                                {/* Center organic blob + hero image */}
                                <div className="relative z-10 flex h-72 w-72 items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#762056] via-[#C8508E] to-[#FF8A5B] p-1.5 shadow-2xl sm:h-80 sm:w-80">
                                    <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-[#F6DCE4]/90 dark:bg-[#3A1230]">
                                        <Image
                                            src="/hero-visual.png"
                                            alt="Right Care Solutions digital growth and analytics"
                                            fill
                                            priority
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Floating Card 1: Top-Left Line Chart */}
                                <div
                                    aria-hidden="true"
                                    className="animate-float-slow absolute -left-2 top-4 z-20 rounded-2xl border border-[#F6DCE4] bg-white/95 p-3.5 shadow-lg backdrop-blur-md dark:border-[#762056]/40 dark:bg-[#14080E]/95 sm:-left-6"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="h-2 w-2 rounded-full bg-[#FF8A5B]" />
                                        <span className="text-[11px] font-bold text-[#14080E] dark:text-[#F6DCE4]">
                                            Growth
                                        </span>
                                    </div>
                                    <svg viewBox="0 0 80 28" className="mt-1.5 h-7 w-20" fill="none">
                                        <path
                                            d="M2 24 L22 12 L42 18 L62 6 L78 4"
                                            stroke="#762056"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <circle cx="78" cy="4" r="3" fill="#FF8A5B" />
                                    </svg>
                                </div>

                                {/* Floating Card 2: Top-Right Pie Card */}
                                <div
                                    aria-hidden="true"
                                    style={{ animationDelay: "0.8s" }}
                                    className="animate-float-slow absolute -right-2 top-8 z-20 rounded-2xl border border-[#F6DCE4] bg-white/95 p-3.5 shadow-lg backdrop-blur-md dark:border-[#762056]/40 dark:bg-[#14080E]/95 sm:-right-4"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6DCE4] text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M11 2v9h9a9 9 0 1 1-9-9zm2 0a9 9 0 0 1 9 9h-9V2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-xs font-extrabold text-[#14080E] dark:text-white">
                                                99.9%
                                            </div>
                                            <div className="text-[10px] text-slate-500 dark:text-[#F6DCE4]/70">
                                                Uptime
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Card 3: Bottom-Left Bar Chart */}
                                <div
                                    aria-hidden="true"
                                    style={{ animationDelay: "1.4s" }}
                                    className="animate-float-slow absolute -bottom-2 left-0 z-20 rounded-2xl border border-[#F6DCE4] bg-white/95 p-3.5 shadow-lg backdrop-blur-md dark:border-[#762056]/40 dark:bg-[#14080E]/95 sm:-left-4"
                                >
                                    <div className="text-[11px] font-bold text-[#762056] dark:text-[#FF8A5B]">
                                        Real Results
                                    </div>
                                    <div className="mt-2 flex items-end gap-1.5">
                                        <span className="h-3 w-2 rounded-t bg-[#F6DCE4]" />
                                        <span className="h-5 w-2 rounded-t bg-[#C8508E]/60" />
                                        <span className="h-4 w-2 rounded-t bg-[#C8508E]" />
                                        <span className="h-7 w-2 rounded-t bg-[#762056]" />
                                        <span className="h-6 w-2 rounded-t bg-[#FF8A5B]" />
                                    </div>
                                </div>

                                {/* Floating Card 4: Bottom-Right Progress Pill */}
                                <div
                                    aria-hidden="true"
                                    style={{ animationDelay: "2s" }}
                                    className="animate-float-slow absolute bottom-4 right-0 z-20 rounded-full border border-[#F6DCE4] bg-white/95 px-4 py-2 shadow-lg backdrop-blur-md dark:border-[#762056]/40 dark:bg-[#14080E]/95 sm:-right-4"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF8A5B]" />
                                        <span className="text-xs font-bold text-[#14080E] dark:text-white">
                                            100% Ownership
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. QUICK STATS */}
                <StatsCounter />

                {/* 4. WHO WE ARE */}
                <section id="about" className="bg-white py-20 dark:bg-[#14080E] sm:py-24">
                    <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                        <FadeIn>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                                WHO WE ARE
                            </p>
                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-4xl">
                                Your partner for technology that just works.
                            </h2>
                            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                                At Right Care Solutions, we turn ideas into dependable digital
                                products. Whether you need a business website, a management
                                system, an online store, or help getting found on Google, we
                                listen first, recommend what truly fits, and build it properly.
                                We believe technology should be simple to use, honest in price,
                                and backed by people who pick up the phone.
                            </p>

                            <div className="mt-10 grid gap-5 text-left sm:grid-cols-3">
                                {[
                                    {
                                        title: "Listen First",
                                        desc: "We understand your goals and workflow before writing a single line of code.",
                                        icon: (
                                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                            </svg>
                                        ),
                                    },
                                    {
                                        title: "Honest Pricing",
                                        desc: "Clear, fixed-price proposals with zero hidden fees or surprise add-ons.",
                                        icon: (
                                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                            </svg>
                                        ),
                                    },
                                    {
                                        title: "People Who Care",
                                        desc: "Direct communication and reliable post-launch support whenever you need us.",
                                        icon: (
                                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                            </svg>
                                        ),
                                    },
                                ].map((pillar, idx) => (
                                    <FadeIn key={pillar.title} delayMs={idx * 100}>
                                        <div className="group h-full rounded-2xl border border-[#F6DCE4] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8508E] hover:shadow-md dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:hover:border-[#FF8A5B]">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6DCE4]/60 text-[#762056] transition-colors group-hover:bg-[#762056] group-hover:text-white dark:bg-[#14080E] dark:text-[#FF8A5B] dark:group-hover:bg-[#FF8A5B] dark:group-hover:text-[#14080E]">
                                                {pillar.icon}
                                            </div>
                                            <h3 className="mt-4 text-base font-bold text-[#14080E] dark:text-white">
                                                {pillar.title}
                                            </h3>
                                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                                                {pillar.desc}
                                            </p>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>

                            <div className="mt-10">
                                <a
                                    href="#services"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#C8508E]/40 bg-[#F6DCE4]/40 px-6 py-2.5 text-sm font-bold text-[#762056] transition-all hover:-translate-y-0.5 hover:bg-[#762056] hover:text-white dark:border-[#FF8A5B]/40 dark:bg-[#3A1230] dark:text-[#FF8A5B] dark:hover:bg-[#FF8A5B] dark:hover:text-[#14080E]"
                                >
                                    Learn More About Us →
                                </a>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* 5. SERVICES */}
                <section
                    id="services"
                    className="bg-[#F6DCE4]/40 py-14 dark:bg-[#3A1230]/40 sm:py-16"
                >
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                                OUR SERVICES
                            </p>
                            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                                Everything your business needs to go digital.
                            </h2>
                        </div>

                        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {services.map((service, idx) => (
                                <FadeIn key={service.title} delayMs={idx * 70}>
                                    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#C8508E] hover:bg-gradient-to-br hover:from-white hover:to-[#F6DCE4]/45 hover:shadow-xl dark:border-[#3A1230] dark:bg-[#14080E] dark:hover:border-[#FF8A5B] dark:hover:from-[#14080E] dark:hover:to-[#3A1230]/60">
                                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#762056]/10 text-[#762056] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-gradient-to-br group-hover:from-[#762056] group-hover:to-[#FF8A5B] group-hover:text-white dark:bg-[#FF8A5B]/15 dark:text-[#FF8A5B]">
                                                    {service.icon}
                                                </div>
                                                <span className="text-xs font-extrabold text-[#C8508E]/40 transition-colors group-hover:text-[#FF8A5B]">
                                                    0{idx + 1}
                                                </span>
                                            </div>
                                            <h3 className="mt-5 text-lg font-bold text-[#14080E] transition-colors group-hover:text-[#762056] dark:text-white dark:group-hover:text-[#FF8A5B]">
                                                {service.title}
                                            </h3>
                                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                                {service.description}
                                            </p>
                                        </div>
                                        <a
                                            href="#contact"
                                            className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#762056] opacity-80 transition-all group-hover:translate-x-1 group-hover:text-[#C8508E] group-hover:opacity-100 dark:text-[#FF8A5B]"
                                        >
                                            Get a Quote <span aria-hidden="true">→</span>
                                        </a>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <a
                                href="#packages"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#762056] transition-colors hover:text-[#C8508E] dark:text-[#FF8A5B]"
                            >
                                View All Services →
                            </a>
                        </div>
                    </div>
                </section>

                {/* 6. WHY CHOOSE US */}
                <WhyChooseUsSection />

                {/* 7. HOW WE WORK */}
                <ProcessTimeline />

                {/* 8. TECHNOLOGIES */}
                <TechStackSection />

                {/* 9. PRICING */}
                <PricingSection />

                {/* 10. TRUSTED GOVERNMENT CLIENTS */}
                <TrustedGovernmentClients />

                {/* 11. TESTIMONIALS */}
                <TestimonialsSlider />

                {/* 11. FAQ */}
                <FaqAccordion />

                {/* 12. FINAL CTA BANNER */}
                <section className="relative overflow-hidden bg-gradient-to-r from-[#14080E] via-[#762056] to-[#FF8A5B] py-20 text-white sm:py-24">
                    {/* Decorative floating orbs */}
                    <div aria-hidden="true" className="animate-float-slow pointer-events-none absolute -left-12 -top-12 h-56 w-56 rounded-full bg-[#C8508E]/25 blur-3xl" />
                    <div aria-hidden="true" className="animate-float-slow pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full bg-[#FF8A5B]/30 blur-3xl" />

                    <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                        <FadeIn>
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F6DCE4] backdrop-blur-sm">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF8A5B]" />
                                Free 24-Hour Consultation
                            </span>
                            <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                                Ready to get the right care for your business?
                            </h2>
                            <p className="mx-auto mt-4 max-w-2xl text-base text-[#F6DCE4]/90 sm:text-lg">
                                Tell us about your project and get a free consultation and quote
                                within 24 hours.
                            </p>
                            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#762056] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F6DCE4] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <span>Get a Free Quote</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                                <a
                                    href="https://wa.me/91[number]"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <span>Chat on WhatsApp</span>
                                </a>
                            </div>
                        </FadeIn>
                    </div>
                </section>
            </main>

            {/* Floating WhatsApp Button */}

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/91[number]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF8A5B] text-[#14080E] shadow-lg transition-transform hover:scale-105 hover:bg-[#C8508E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A5B] focus-visible:ring-offset-2"
            >
                <svg
                    className="h-7 w-7"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.531c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.688.797 1.984.938.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
                </svg>
            </a>
        </div>
    );
}
