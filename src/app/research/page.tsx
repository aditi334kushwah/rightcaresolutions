import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { ResearchFaq } from "@/components/research/ResearchFaq";

export const metadata: Metadata = {
  title: "Research & Content Writing Services | Right Care Solutions",
  description:
    "Right Care Solutions offers research reports, white papers, market studies, data analysis, and professional research content writing. Get a free quote today.",
  keywords: [
    "research writing services",
    "white paper writing",
    "market research India",
    "survey data analysis",
  ],
};

const whatWeResearch = [
  {
    title: "Technology and Software",
    desc: "Emerging tools, system comparisons, and digital transformation.",
  },
  {
    title: "Data and Survey Analysis",
    desc: "Field data, GIS and spatial insights, and trend analysis.",
  },
  {
    title: "Education and Training",
    desc: "Learning methods, skill gaps, and ed-tech adoption.",
  },
  {
    title: "Business and Market",
    desc: "Market studies, competitor analysis, and feasibility studies.",
  },
  {
    title: "Public Programmes",
    desc: "Sanitation, governance, and community-impact studies.",
  },
];

const writingServices = [
  {
    num: "01",
    title: "Research Reports and White Papers",
    desc: "In-depth, evidence-based reports on technology, business, or public-sector topics, ready to publish or present.",
    youGet: "Problem statement, methodology, findings, charts, conclusions, and references.",
  },
  {
    num: "02",
    title: "Market and Feasibility Studies",
    desc: "Know your market before you invest. We study demand, competitors, pricing, and risks.",
    youGet: "Market overview, competitor analysis, SWOT, and recommendations.",
  },
  {
    num: "03",
    title: "Survey and Data Analysis Reports",
    desc: "We turn your raw data into easy-to-read insights with tables, graphs, and summaries.",
    youGet: "Cleaned data, statistical analysis, visual charts, and a written interpretation.",
  },
  {
    num: "04",
    title: "Case Studies and Project Documentation",
    desc: "Show your success clearly. We document your projects and outcomes professionally.",
    youGet: "Structured case studies, impact summaries, and presentation-ready content.",
  },
  {
    num: "05",
    title: "Technical and Industry Articles",
    desc: "Authoritative articles and blog content that build your credibility.",
    youGet: "SEO-friendly, well-researched, plagiarism-free articles.",
  },
  {
    num: "06",
    title: "Literature Review and Research Support",
    desc: "We help you find, organize, and summarize existing studies on your topic, and guide your research structure and methodology.",
    youGet: "Source summaries, reference lists (APA, IEEE, etc.), and editing and proofreading.",
  },
];

const howItWorks = [
  { step: "01", title: "Share your topic", desc: "Tell us your goal, audience, and deadline. Every good piece of research starts with a clear understanding of what you need. Fill in our short enquiry form or message us on WhatsApp and tell us your topic, why you need the research, who will read it, and when you need it. Our team reviews your request and replies within 24 hours." },
  { step: "02", title: "We plan", desc: "You get a clear outline, scope, and quote.Before we write a single page, we put the plan in writing. You receive a proposed outline showing the sections and topics we will cover, the scope of work (pages, charts, number of references), a delivery timeline, and a fixed quote" },
  { step: "03", title: "We research and write", desc: "Draft prepared with credible sources.This is where our team gets to work. We gather information from reliable sources such as official reports, published studies, and trusted industry data, then analyze it and turn it into clear, well-structured content." },
  { step: "04", title: "Review and revise", desc: "You give feedback, we refine.We share the draft with you and listen to your feedback. If you want a section expanded, the tone adjusted, or a point explained differently, simply tell us. We refine the content based on your comments until it matches what you had in mind." },
  { step: "05", title: "Final delivery", desc: "Polished content with a similarity report on request.Once you are happy with the content, we deliver the final, polished version in your preferred format, such as Word or PDF, along with the reference list and any charts or data files." },
];

const promises = [
  { title: "Original content", desc: "Written from scratch, never copied." },
  { title: "Credible sources", desc: "Properly cited and verifiable." },
  { title: "Confidential", desc: "Your topic and data stay private." },
  { title: "Clear language", desc: "Simple, accurate, and professional." },
  { title: "Revisions included", desc: "We refine until you are satisfied." },
];

const audiences = [
  "Companies and startups needing reports or white papers",
  "Government and NGO teams needing study documentation",
  "Institutions and ed-tech organizations",
  "Professionals and consultants",
  "Researchers needing editing, analysis, or structuring support",
];

const topics = [
  "AI in Education",
  "Digital Transformation for MSMEs",
  "GIS in Urban Planning",
  "Smart Sanitation Monitoring",
  "Skill Gap Analysis in IT",
  "E-commerce Trends in India",
  "Data-Driven Governance",
];

const insights = [
  {
    title: "How Digital Surveys Cut Field Errors by Over 60% in Local Governance",
    summary:
      "Replacing paper registers with mobile-first data collection gives municipal teams live visibility, faster validation, and cleaner reporting.",
  },
  {
    title: "Why MSMEs in India Are Moving from Spreadsheets to Custom Web Portals",
    summary:
      "A practical look at how tailored dashboards reduce manual follow-ups, centralize customer data, and pay for themselves within months.",
  },
  {
    title: "Using GIS Mapping to Plan Better Infrastructure and Sanitation Drives",
    summary:
      "How geo-tagged asset records and spatial dashboards help planners spot service gaps and allocate field teams effectively.",
  },
];

export default function ResearchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#14080E]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (Split Layout with 3 Oval-Framed Research Images) */}
        <section className="relative overflow-hidden bg-[#FDFBFC] py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <FadeIn direction="left">
                <nav
                  aria-label="Breadcrumb"
                  className="text-md font-semibold text-[#762056] dark:text-[#FF8A5B]"
                >
                  <span>Research</span>
                </nav>

                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Research &amp;{" "}
                  <span className="bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] bg-clip-text text-transparent underline decoration-[#FF8A5B]/60 decoration-4 underline-offset-4">
                    Insights
                  </span>{" "}
                  for Smarter Decisions.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                  Data-driven research, clear analysis, and professionally written
                  content, from a team that cares about getting it right.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="rounded-full bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] px-7 py-3 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    Request Research →
                  </Link>
                  <a
                    href="#what-we-research"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#14080E] transition-colors hover:text-[#762056] dark:text-white dark:hover:text-[#FF8A5B]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8508E]/40 bg-white text-[#762056] shadow-xs dark:bg-[#3A1230] dark:text-[#FF8A5B]">
                      ▶
                    </span>
                    Explore Topics
                  </a>
                </div>

                {/* 3 Mini Stat Cards */}
                <div className="mt-9 grid grid-cols-3 gap-3.5">
                  <div className="rounded-2xl border border-[#F6DCE4] bg-white p-4 shadow-xs dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <div className="text-xl font-extrabold text-[#762056] dark:text-[#FF8A5B]">
                      100%
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-[#F6DCE4]/75">
                      Original Content
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#F6DCE4] bg-white p-4 shadow-xs dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <div className="text-xl font-extrabold text-[#C8508E]">
                      24 hrs
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-[#F6DCE4]/75">
                      Outline &amp; Quote
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#F6DCE4] bg-white p-4 shadow-xs dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <div className="text-xl font-extrabold text-[#14080E] dark:text-white">
                      5+
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-[#F6DCE4]/75">
                      Research Domains
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: 3 Overlapping Oval-Framed Images */}
            <div className="lg:col-span-6">
              <FadeIn direction="right">
                <div className="relative mx-auto flex max-w-lg items-center justify-center py-6">
                  {/* Left Oval */}
                  <div className="relative -mr-6 h-56 w-36 overflow-hidden rounded-full border-4 border-white bg-[#F6DCE4] shadow-xl dark:border-[#3A1230] sm:h-64 sm:w-44">
                    <Image
                      src="/research/hero-img2.png"
                      alt="Data and Survey Analysis"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Center Tall Oval */}
                  <div className="relative z-10 h-72 w-44 overflow-hidden rounded-full border-[6px] border-white bg-[#762056] shadow-2xl dark:border-[#3A1230] sm:h-80 sm:w-52">
                    <Image
                      src="/research/hero-img.png"
                      alt="GIS and Spatial Insights"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Right Oval */}
                  <div className="relative -ml-6 h-56 w-36 overflow-hidden rounded-full border-4 border-white bg-[#FFE8DF] shadow-xl dark:border-[#3A1230] sm:h-64 sm:w-44">
                    <Image
                      src="/research/hero-img3.png"
                      alt="Field Survey Research"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Decorative 3 Dots */}
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3A1230]/40 dark:bg-[#F6DCE4]/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#762056] dark:bg-[#FF8A5B]" />
                  <span className="h-2 w-2 rounded-full bg-[#3A1230]/40 dark:bg-[#F6DCE4]/40" />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                RESEARCH AT RIGHT CARE
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                Good decisions start with good research.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-lg">
                At Right Care Solutions, research is part of how we build
                technology. We study problems, analyze data, and turn findings
                into clear, useful insights. Now we also offer this expertise to
                you. Whether you need a market study, a technical report, or
                well-written research content for your organization, our team can
                help.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* What We Research */}
        <section id="what-we-research" className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  FOCUS AREAS
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  What We Research
                </h2>
              </div>
            </FadeIn>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {whatWeResearch.map((item, idx) => (
                <FadeIn key={item.title} delayMs={idx * 60}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#F6DCE4] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#C8508E] hover:bg-gradient-to-br hover:from-[#762056] hover:to-[#C8508E] hover:text-white hover:shadow-xl dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6DCE4]/70 text-xs font-extrabold text-[#762056] transition-colors group-hover:bg-white/20 group-hover:text-white dark:bg-[#14080E] dark:text-[#FF8A5B]">
                          0{idx + 1}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#FF8A5B] opacity-60 transition-opacity group-hover:bg-white group-hover:opacity-100" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-[#14080E] transition-colors group-hover:text-white dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 transition-colors group-hover:text-[#F6DCE4] dark:text-[#F6DCE4]/80">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Research Writing Services */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  WE CAN WRITE RESEARCH CONTENT FOR YOU
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Research Writing Services
                </h2>
                <p className="mt-4 text-sm text-slate-600 dark:text-[#F6DCE4]/85 sm:text-base">
                  Do you have the idea but not the time to write it up? Our
                  research team can help you create clear, accurate, and
                  well-structured content.
                </p>
              </div>
            </FadeIn>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {writingServices.map((srv, idx) => (
                <FadeIn key={srv.num} delayMs={idx * 60}>
                  <div className="group flex h-full flex-col justify-between rounded-3xl border border-[#F6DCE4] bg-gradient-to-br from-[#F6DCE4]/55 via-white to-[#FFE8DF]/55 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8508E] hover:shadow-xl dark:border-[#3A1230] dark:from-[#3A1230]/60 dark:via-[#14080E] dark:to-[#3A1230]/40">
                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#762056] to-[#FF8A5B] text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-[#14080E] dark:text-white">
                        {srv.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                        {srv.desc}
                      </p>
                    </div>
                    <div className="mt-5 rounded-xl bg-white/80 p-3.5 text-xs ring-1 ring-[#F6DCE4] dark:bg-[#14080E]/70 dark:ring-[#3A1230]">
                      <strong className="text-[#762056] dark:text-[#FF8A5B]">
                        You get:{" "}
                      </strong>
                      <span className="text-slate-700 dark:text-[#F6DCE4]/90">
                        {srv.youGet}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works (Vertical Dotted Alternating Timeline) */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  OUR PROCESS
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  How It Works
                </h2>
              </div>
            </FadeIn>

            <div className="relative mt-14 space-y-12">
              {howItWorks.map((item, idx) => {
                const isEven = idx % 2 === 1;
                const icons = [
                  <svg key="1" className="h-16 w-16 text-[#762056] dark:text-[#FF8A5B]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>,
                  <svg key="2" className="h-16 w-16 text-[#C8508E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>,
                  <svg key="3" className="h-16 w-16 text-[#762056] dark:text-[#FF8A5B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>,
                  <svg key="4" className="h-16 w-16 text-[#C8508E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>,
                  <svg key="5" className="h-16 w-16 text-[#FF8A5B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>,
                ];

                return (
                  <FadeIn
                    key={item.step}
                    direction={isEven ? "right" : "left"}
                    delayMs={idx * 80}
                  >
                    <div className="grid items-center gap-4 text-center md:grid-cols-11 md:gap-6 md:text-left">
                      {/* Left Column (Desktop) / Icon or Text */}
                      <div
                        className={`md:col-span-5 ${isEven
                          ? "order-3 flex justify-center md:order-1"
                          : "order-2 md:order-1"
                          }`}
                      >
                        {isEven ? (
                          <div className="transition-transform duration-300 hover:scale-110">
                            {icons[idx]}
                          </div>
                        ) : (
                          <div className="border-b-2 border-dotted border-[#C8508E]/50 pb-4">
                            <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#14080E] dark:text-white sm:text-xl">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-[#762056] dark:text-[#FF8A5B]">
                              {item.desc}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Center Step Number + Vertical Dotted Line */}
                      <div className="order-1 flex flex-col items-center justify-center md:col-span-1 md:order-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-[#F6DCE4]/70">
                          STEP
                        </span>
                        <span className="text-2xl font-extrabold text-[#C8508E] dark:text-[#FF8A5B]">
                          {item.step}
                        </span>
                        {idx < howItWorks.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="mt-2 hidden h-12 border-l-2 border-dotted border-[#C8508E]/60 md:block"
                          />
                        )}
                      </div>

                      {/* Right Column (Desktop) / Text or Icon */}
                      <div
                        className={`md:col-span-5 ${isEven
                          ? "order-2 md:order-3 md:text-right"
                          : "order-3 flex justify-center md:order-3"
                          }`}
                      >
                        {isEven ? (
                          <div className="border-b-2 border-dotted border-[#C8508E]/50 pb-4">
                            <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#14080E] dark:text-white sm:text-xl">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-[#762056] dark:text-[#FF8A5B]">
                              {item.desc}
                            </p>
                          </div>
                        ) : (
                          <div className="transition-transform duration-300 hover:scale-110">
                            {icons[idx]}
                          </div>
                        )}
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Research Promise + Who Can Use This Service */}
        <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/35 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn direction="left">
              <div className="h-full rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-sm dark:border-[#3A1230] dark:bg-[#14080E]">
                <h2 className="text-2xl font-extrabold text-[#14080E] dark:text-white">
                  Our Research Promise
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm">
                  {promises.map((p) => (
                    <li key={p.title} className="flex items-start gap-3">
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      <div>
                        <strong className="text-[#14080E] dark:text-white">
                          {p.title}:{" "}
                        </strong>
                        <span className="text-slate-600 dark:text-[#F6DCE4]/80">
                          {p.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="right" delayMs={100}>
              <div className="h-full rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-sm dark:border-[#3A1230] dark:bg-[#14080E]">
                <h2 className="text-2xl font-extrabold text-[#14080E] dark:text-white">
                  Who Can Use This Service?
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm">
                  {audiences.map((aud) => (
                    <li key={aud} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF8A5B]" />
                      <span className="text-slate-700 dark:text-[#F6DCE4]/85">
                        {aud}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Sample Research Topics + Latest Insights */}
        <section className="bg-white py-14 dark:bg-[#14080E] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                  SAMPLE TOPICS
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-5xl">
                  Sample Research Topics
                </h2>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[#F6DCE4] bg-[#F6DCE4]/40 px-4 py-2 text-xs font-semibold text-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/60 dark:text-[#FF8A5B]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Latest Insights */}
            <div className="mt-14">
              <FadeIn>
                <h2 className="text-center text-3xl font-extrabold text-[#14080E] dark:text-white sm:text-4xl">
                  Latest Insights
                </h2>
              </FadeIn>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {insights.map((art, idx) => (
                  <FadeIn key={art.title} delayMs={idx * 70}>
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#F6DCE4] bg-[#F6DCE4]/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#3A1230]/40">
                      <div>
                        <h3 className="text-base font-bold text-[#14080E] dark:text-white">
                          {art.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#F6DCE4]/80">
                          {art.summary}
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#762056] hover:text-[#C8508E] dark:text-[#FF8A5B]"
                      >
                        Read More →
                      </Link>
                    </article>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ResearchFaq />

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-[#14080E] via-[#762056] to-[#FF8A5B] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Have a research topic in mind?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-[#F6DCE4] sm:text-lg">
                Share your idea and get a clear outline and quote within 24
                hours.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#762056] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Request Research Support
                </Link>
                <a
                  href="https://wa.me/919027811488"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-transform hover:-translate-y-0.5"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </div>
  );
}

