import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { TrustedGovernmentClients } from "@/components/home/TrustedGovernmentClients";

const industries = [
  {
    title: "Local Government & Municipalities",
    desc: "Citizen portals, Swachh Bharat monitoring, GIS mapping, and digital record systems.",
  },
  {
    title: "Healthcare & Clinics",
    desc: "Doctor appointment booking, diagnostic lab websites, and patient management portals.",
  },
  {
    title: "Schools & Institutions",
    desc: "Student portals, admission forms, fee dashboards, and institutional websites.",
  },
  {
    title: "Retail & E-commerce",
    desc: "Fast online stores with secure payment gateways and easy inventory management.",
  },
  {
    title: "Startups & Growing Businesses",
    desc: "Custom web apps, CRM/ERP workflows, and high-converting business websites.",
  },
  {
    title: "NGOs & Research Organizations",
    desc: "Mobile-based field surveys, real-time data collection, and impact dashboards.",
  },
];

const trustPillars = [
  {
    num: "01",
    title: "Fixed-Price Contracts",
    desc: "You know the exact investment before we write a single line of code.",
  },
  {
    num: "02",
    title: "On-Time Delivery",
    desc: "Clear milestones and weekly progress updates so you never have to chase us.",
  },
  {
    num: "03",
    title: "100% Source Ownership",
    desc: "Complete codebase, design files, and content belong to you on delivery.",
  },
  {
    num: "04",
    title: "Dedicated Support",
    desc: "Real human support after launch—we answer the phone when you need us.",
  },
];

export default function ClientsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-grid-pattern py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>
              <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#762056] dark:text-[#FF8A5B]">
                <Link href="/" className="hover:underline">
                  Home
                </Link>{" "}
                <span className="mx-1.5 text-slate-400">/</span>
                <span>Clients</span>
              </nav>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                Our{" "}
                <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                  Clients &amp; Partners
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                Trusted by local government bodies, educational institutions,
                clinics, and growing businesses across India.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Reused Government Clients Section */}
        <TrustedGovernmentClients />

        {/* Industries We Serve */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  INDUSTRIES WE SERVE
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Tailored solutions for every sector.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((ind, idx) => (
                <FadeIn key={ind.title} delayMs={idx * 60}>
                  <div className="h-full rounded-2xl border border-[#F6DCE4] bg-[#F6DCE4]/25 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <span className="text-xs font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#14080E] dark:text-white">
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                      {ind.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Why Clients Trust Us */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  OUR GUARANTEE
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Why clients stay with us.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {trustPillars.map((item, idx) => (
                <FadeIn key={item.num} delayMs={idx * 70}>
                  <div className="h-full rounded-2xl border border-[#F6DCE4] bg-white p-6 shadow-sm dark:border-[#3A1230] dark:bg-[#14080E]">
                    <span className="inline-block rounded-lg bg-[#762056] px-2.5 py-1 text-xs font-bold text-white">
                      {item.num}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#14080E] dark:text-white">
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

        {/* Reused Testimonials Marquee */}
        <TestimonialsSlider />

        {/* CTA Banner */}
        <section className="bg-gradient-to-r from-[#14080E] via-[#762056] to-[#FF8A5B] py-14 text-white sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to become our next success story?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#F6DCE4] sm:text-base">
                Tell us about your project and get a free consultation within 24
                hours.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#762056] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Start Your Project →
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </div>
  );
}

