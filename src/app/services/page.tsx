import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section with Uploaded Background Image */}
        <section className="relative overflow-hidden py-16 sm:py-20">
          <Image
            src="/services-bg.png"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white/85 via-[#FDFBFC]/75 to-[#F6DCE4]/75 dark:from-[#14080E]/90 dark:via-[#14080E]/85 dark:to-[#3A1230]/85"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>

              <span className="mt-4 inline-block rounded-full border border-[#C8508E]/30 bg-white/80 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-[#762056] backdrop-blur-sm dark:border-[#FF8A5B]/30 dark:bg-[#3A1230]/80 dark:text-[#FF8A5B]">
                END-TO-END DIGITAL SOLUTIONS
              </span>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl lg:text-6xl">
                Our{" "}
                <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                  Services
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-[#F6DCE4]/90 sm:text-lg">
                From custom software and UI/UX design to GIS, surveys, training,
                and IT consulting—practical digital solutions built around your
                workflow with fixed pricing and genuine care.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Get a Free Quote →
                </Link>
                <Link
                  href="/packages"
                  className="rounded-full border border-[#C8508E]/40 bg-white/85 px-7 py-3.5 text-sm font-bold text-[#14080E] backdrop-blur-sm transition-colors hover:bg-white dark:border-[#762056] dark:bg-[#3A1230]/80 dark:text-white"
                >
                  View Packages
                </Link>
              </div>

              {/* 3 Quick Highlights */}
              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-4 rounded-2xl border border-white/60 bg-white/75 p-5 shadow-md backdrop-blur-md dark:border-[#3A1230] dark:bg-[#14080E]/80">
                <div>
                  <div className="text-2xl font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                    10+
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-[#F6DCE4]/80">
                    Specialized Services
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#C8508E]">
                    100%
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-[#F6DCE4]/80">
                    Source Ownership
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#14080E] dark:text-white">
                    24 hrs
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-[#F6DCE4]/80">
                    Quote Turnaround
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Interactive Services Catalog */}
        <ServicesCatalog />
      </main>
    </div>
  );
}
