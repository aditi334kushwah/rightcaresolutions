import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-grid-pattern py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>
              <nav
                aria-label="Breadcrumb"
                className="text-md font-semibold text-[#762056] dark:text-[#FF8A5B]"
              >
                <span>Careers</span>
              </nav>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                Careers at{" "}
                <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent">
                  Right Care Solutions
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                We&apos;re always excited to meet curious developers, designers,
                researchers, and problem-solvers who care about building honest,
                reliable technology.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] px-7 py-3 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                >
                  Send Your Resume →
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </div>
  );
}

