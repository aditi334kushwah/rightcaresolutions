import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/contact/ContactForm";

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
            <Navbar />

            <main className="flex-1">
                {/* Hero Showcase (Fanned Technical Cards Style) */}
                <section className="bg-grid-pattern relative overflow-hidden py-14 sm:py-16">
                    <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
                        <FadeIn>
                            <nav aria-label="Breadcrumb" className="text-md font-semibold text-[#762056] dark:text-[#FF8A5B]">

                                <span>Contact Us</span>
                            </nav>

                            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                                Let&apos;s Build{" "}
                                <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                                    Something Great
                                </span>{" "}
                                Together
                            </h1>

                            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                                Tell us about your project and get a free consultation and
                                fixed-price quote within 24 hours.
                            </p>

                            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-[#762056] dark:text-[#FF8A5B] sm:text-sm">
                                <span>• 24-Hour Response</span>
                                <span>• Fixed-Price Quote</span>
                                <span>• Direct Tech Consultation</span>
                            </div>
                        </FadeIn>

                        {/* Fanned Technical Showcase Cards */}
                        <FadeIn delayMs={120}>
                            <div className="relative mx-auto mt-12 flex max-w-4xl items-center justify-center py-4">
                                {/* Left Tilted Technical Card */}
                                <div className="hidden w-64 -rotate-6 rounded-2xl border border-[#F6DCE4] bg-gradient-to-br from-[#3A1230] to-[#762056] p-5 text-left text-white shadow-xl md:block">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF8A5B]">
                                        Architecture
                                    </span>
                                    <h3 className="mt-1 text-base font-bold">Cloud &amp; APIs</h3>
                                    <p className="mt-1.5 text-xs text-[#F6DCE4]/80">
                                        Node.js · Python · FastAPI · AWS Cloud Hosting
                                    </p>
                                    <div className="mt-4 h-1.5 w-full rounded-full bg-white/15">
                                        <div className="h-full w-4/5 rounded-full bg-[#FF8A5B]" />
                                    </div>
                                </div>

                                {/* Center Main Technical Card */}
                                <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#F6DCE4] bg-white p-6 text-left shadow-2xl dark:border-[#762056]/50 dark:bg-[#14080E] sm:p-7">
                                    <div className="flex items-center justify-between border-b border-[#F6DCE4] pb-3 dark:border-[#3A1230]">
                                        <div className="flex items-center gap-1.5">
                                            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                        </div>
                                        <span className="rounded-full bg-[#F6DCE4]/70 px-3 py-0.5 text-[10px] font-bold text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                            Free Consultation
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-lg font-extrabold text-[#14080E] dark:text-white">
                                        Right Care Tech Consultation
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                                        Get a clear technical roadmap, timeline, and fixed-price
                                        proposal tailored to your workflow.
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {["Next.js", "React.js", "TypeScript", "Python", "AWS"].map(
                                            (tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded-lg bg-[#F6DCE4]/50 px-2.5 py-1 text-[11px] font-semibold text-[#762056] dark:bg-[#3A1230] dark:text-[#F6DCE4]"
                                                >
                                                    {tech}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>

                                {/* Right Tilted Technical Card */}
                                <div className="hidden w-64 rotate-6 rounded-2xl border border-[#F6DCE4] bg-gradient-to-br from-[#C8508E] to-[#FF8A5B] p-5 text-left text-white shadow-xl md:block">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">
                                        Performance
                                    </span>
                                    <h3 className="mt-1 text-base font-bold">SEO &amp; Speed</h3>
                                    <p className="mt-1.5 text-xs text-white/90">
                                        99.9% Uptime · Core Web Vitals · Full Ownership
                                    </p>
                                    <div className="mt-4 h-1.5 w-full rounded-full bg-white/25">
                                        <div className="h-full w-11/12 rounded-full bg-white" />
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Contact Info + Form */}
                <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                        {/* Left Info Cards */}
                        <div className="space-y-5 lg:col-span-5">
                            <FadeIn direction="left">
                                <div className="rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-sm dark:border-[#3A1230] dark:bg-[#14080E]">
                                    <h2 className="text-xl font-extrabold text-[#14080E] dark:text-white">
                                        Direct Contact
                                    </h2>
                                    <p className="mt-1.5 text-xs text-slate-500 dark:text-[#F6DCE4]/70">
                                        Mon–Sat, 10:00 AM – 7:00 PM · 24 hrs Response Time
                                    </p>

                                    <div className="mt-6 space-y-4 text-sm">
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                                </svg>
                                            </span>
                                            <div>
                                                <div className="text-xs font-semibold text-slate-500 dark:text-[#F6DCE4]/60">
                                                    Phone
                                                </div>
                                                <div className="font-bold text-[#14080E] dark:text-white">
                                                    +91 90278 11488
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-[#C8508E] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                                </svg>
                                            </span>
                                            <div>
                                                <div className="text-xs font-semibold text-slate-500 dark:text-[#F6DCE4]/60">
                                                    Email
                                                </div>
                                                <div className="font-bold text-[#14080E] dark:text-white">
                                                    info@sdvedutech.in
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                    <circle cx="12" cy="10" r="3" />
                                                </svg>
                                            </span>
                                            <div>
                                                <div className="text-xs font-semibold text-slate-500 dark:text-[#F6DCE4]/60">
                                                    Office Address
                                                </div>
                                                <div className="font-bold text-[#14080E] dark:text-white">
                                                    01, FF, STPI IT Park Sector D, Shastri Puram, Sikandra, Agra, Uttar Pradesh
                                                </div>
                                                <div className="mt-2 text-xs font-semibold text-slate-500 dark:text-[#F6DCE4]/60">
                                                    Registered Office
                                                </div>
                                                <div className="font-semibold text-[#14080E] dark:text-white/90">
                                                    70, Mittal Colony, Ikon City, Near Maghtai, Agra – 283105
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <a
                                        href="https://wa.me/919027811488"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF8A5B] px-6 py-3 text-sm font-bold text-[#14080E] shadow-sm transition-all hover:bg-[#C8508E] hover:text-white"
                                    >
                                        Chat on WhatsApp →
                                    </a>
                                </div>
                            </FadeIn>
                        </div>

                        {/* Right Form */}
                        <div className="lg:col-span-7">
                            <FadeIn direction="right" delayMs={100}>
                                <ContactForm />
                            </FadeIn>
                        </div>
                    </div>

                    {/* Embedded Map */}
                    <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <FadeIn>
                            <div className="overflow-hidden rounded-3xl border border-[#F6DCE4] bg-white p-2 shadow-lg dark:border-[#3A1230] dark:bg-[#14080E]">
                                <iframe
                                    title="Right Care Solutions Office Location - STPI IT Park, Agra"
                                    src="https://www.google.com/maps?q=STPI+IT+Park+Sector+D+Shastri+Puram+Sikandra+Agra+Uttar+Pradesh&output=embed"
                                    className="h-80 w-full rounded-2xl border-0 sm:h-96"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            </div>
                        </FadeIn>
                    </div>
                </section>
            </main>
        </div>
    );
}

