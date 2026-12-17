import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { AboutHeroCarousel } from "@/components/about/AboutHeroCarousel";

const whatWeDo = [
  {
    title: "Website Design & Development",
    desc: "Modern, fast, mobile-friendly websites",
  },
  {
    title: "Custom Software & Web Apps",
    desc: "Portals, dashboards, and management systems",
  },
  {
    title: "E-commerce Solutions",
    desc: "Secure online stores",
  },
  {
    title: "SEO & Digital Marketing",
    desc: "More visibility and more customers",
  },
  {
    title: "Data Digitization",
    desc: "Paper records turned into organized digital data",
  },
  {
    title: "IT Consulting & Training",
    desc: "Practical guidance and team training",
  },
];

const values = [
  {
    num: "01",
    title: "Honesty First",
    desc: "We tell you what is possible, what is not, and what it will really cost. No overselling.",
  },
  {
    num: "02",
    title: "Quality Over Shortcuts",
    desc: "We write clean, well-tested code, because good work saves you money in the long run.",
  },
  {
    num: "03",
    title: "Clear Communication",
    desc: "Plain language, regular updates, and quick replies. You will never be left guessing.",
  },
  {
    num: "04",
    title: "Ownership & Accountability",
    desc: "If something goes wrong on our side, we fix it. We stand behind what we build.",
  },
  {
    num: "05",
    title: "Care After Launch",
    desc: "Delivery is not the end. We keep supporting you as your business grows.",
  },
];

const whyRightCare = [
  {
    title: "Startup energy, professional standards",
    desc: "We move fast without cutting corners.",
  },
  {
    title: "Direct access",
    desc: "You talk to the people actually building your project, not a sales middleman.",
  },
  {
    title: "Fixed, transparent pricing",
    desc: "Know the full cost before work begins.",
  },
  {
    title: "Full ownership",
    desc: "Source code, design files, and content belong to you.",
  },
  {
    title: "Built around you",
    desc: "Every solution is shaped by your workflow, not a one-size-fits-all template.",
  },
];

const approachSteps = [
  {
    num: "01",
    title: "Understand",
    desc: "We learn your business, goals, and budget.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "We define scope, timeline, and cost in writing.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We design and develop, sharing progress along the way.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "We test thoroughly, go live, and train your team.",
  },
  {
    num: "05",
    title: "Support",
    desc: "We stay with you for updates, fixes, and growth.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        {/* 1. PAGE BANNER CAROUSEL */}
        <AboutHeroCarousel />

        {/* 2. OUR STORY (Image 2 Style with Curly Connector) */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <FadeIn direction="left">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                    OUR STORY
                  </p>
                  <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                    We started Right Care Solutions to do technology the right way.
                  </h2>
                </FadeIn>
              </div>

              <div className="lg:col-span-6">
                <FadeIn direction="right" delayMs={100}>
                  <div className="relative overflow-hidden rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-lg dark:border-[#3A1230] dark:bg-[#14080E] sm:p-8">
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B]" />

                    <div className="space-y-5">
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-xs font-extrabold text-[#762056] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                          01
                        </span>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-base">
                          Too many businesses get websites and software that look
                          good on delivery day but fall apart later. Slow support,
                          hidden charges, and code nobody can explain. We started
                          Right Care Solutions in [Year] to change that.
                        </p>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-xs font-extrabold text-[#C8508E] dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                          02
                        </span>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-base">
                          We are a [City]-based software and IT company that helps
                          businesses, institutions, and startups build digital
                          products they can actually depend on. We listen to your
                          problem first, suggest only what you truly need, and
                          build it with clean code and clear communication.
                        </p>
                      </div>

                      <div className="rounded-2xl border-l-4 border-[#FF8A5B] bg-[#F6DCE4]/40 p-4 dark:bg-[#3A1230]/50">
                        <p className="text-sm font-bold leading-relaxed text-[#762056] dark:text-[#FF8A5B] sm:text-base">
                          &ldquo;For us, &lsquo;Right Care&rsquo; is not just a
                          name. It is how we work: the right solution, built with
                          the right care.&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MISSION AND VISION */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <FadeIn direction="left">
                <div className="h-full rounded-3xl border border-[#F6DCE4] bg-gradient-to-br from-[#F6DCE4]/40 to-white p-8 shadow-sm dark:border-[#3A1230] dark:from-[#3A1230]/50 dark:to-[#14080E]">
                  <span className="inline-block rounded-full bg-[#762056] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Our Mission
                  </span>
                  <p className="mt-5 text-lg font-medium leading-relaxed text-[#14080E] dark:text-[#F6DCE4]">
                    To make quality software and digital services accessible and
                    affordable for every business, big or small.
                  </p>
                </div>
              </FadeIn>

              <FadeIn direction="right" delayMs={100}>
                <div className="h-full rounded-3xl border border-[#F6DCE4] bg-gradient-to-br from-[#FFE8DF]/50 to-white p-8 shadow-sm dark:border-[#3A1230] dark:from-[#3A1230]/50 dark:to-[#14080E]">
                  <span className="inline-block rounded-full bg-[#FF8A5B] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14080E]">
                    Our Vision
                  </span>
                  <p className="mt-5 text-lg font-medium leading-relaxed text-[#14080E] dark:text-[#F6DCE4]">
                    To become one of India&apos;s most trusted technology partners,
                    known for honest work, dependable delivery, and long-term support.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 4. WHAT WE DO */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  WHAT WE DO
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  One team for your complete digital needs.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {whatWeDo.map((item, idx) => (
                <FadeIn key={item.title} delayMs={idx * 60}>
                  <div className="h-full rounded-2xl border border-[#F6DCE4] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#14080E]">
                    <span className="text-xs font-extrabold text-[#C8508E]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#14080E] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-[#F6DCE4]/80">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 rounded-full bg-[#762056] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#3A1230]"
              >
                Explore All Services →
              </Link>
            </div>
          </div>
        </section>

        {/* 5. OUR VALUES */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  WHAT WE STAND FOR
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  The principles behind every project.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((val, idx) => (
                <FadeIn key={val.title} delayMs={idx * 70}>
                  <div className="h-full rounded-2xl border border-[#F6DCE4] bg-[#F6DCE4]/25 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <span className="inline-block rounded-lg bg-[#762056] px-2.5 py-1 text-xs font-bold text-white">
                      {val.num}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#14080E] dark:text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                      {val.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 6. WHY WORK WITH US (Image 3 Style: Floating Metric/Highlight Cards + Right Content) */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {whyRightCare.map((item, idx) => (
                  <FadeIn key={item.title} direction="left" delayMs={idx * 70}>
                    <div className="h-full rounded-2xl border border-[#F6DCE4] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#14080E]">
                      <h3 className="text-sm font-bold text-[#762056] dark:text-[#FF8A5B]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                        {item.desc}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <div className="lg:col-span-6">
                <FadeIn direction="right">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                    WHY RIGHT CARE
                  </p>
                  <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                    A young team with big commitment.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85">
                    We combine startup agility with disciplined engineering so your
                    project launches on time, stays within budget, and remains easy to
                    maintain.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HOW WE WORK (Image 4 Style: 5-Step Alternating Timeline) */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  OUR APPROACH
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  From idea to launch, and beyond.
                </h2>
              </div>
            </FadeIn>

            <div className="mt-12 space-y-6">
              {approachSteps.map((step, idx) => (
                <FadeIn
                  key={step.num}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delayMs={idx * 80}
                >
                  <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#F6DCE4] bg-gradient-to-r from-[#F6DCE4]/35 to-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:from-[#3A1230]/50 dark:to-[#14080E] sm:flex-row sm:items-center sm:p-7">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#762056] text-sm font-extrabold text-white shadow-sm">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#14080E] dark:text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-[#F6DCE4]/80">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

