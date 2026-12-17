"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FadeIn } from "../FadeIn";

type ServiceCategory = "All" | "Main" | "Additional";

interface ServiceItem {
  num: string;
  category: "Main" | "Additional";
  title: string;
  tagline: string;
  image: string;
  description: string;
  included: string[];
  bestFor: string;
  benefits: string;
}

const servicesList: ServiceItem[] = [
  {
    num: "01",
    category: "Main",
    title: "Software Development",
    tagline: "Custom software built around the way you work.",
    image: "/services/service-software.png",
    description:
      "Off-the-shelf software rarely fits a business perfectly. We design and develop custom software that matches your exact workflow, so your team spends less time on manual work and more time on growth. Our developers build secure, scalable web applications, portals, and management systems using modern technologies, with clean code that is easy to maintain and extend.",
    included: [
      "Custom web and mobile applications",
      "Business websites and e-commerce stores",
      "Admin dashboards and reporting tools",
      "ERP, CRM, and management systems",
      "API development and third-party integrations",
      "Testing, deployment, and maintenance",
    ],
    bestFor: "Startups, schools, shops, government offices, and growing businesses.",
    benefits: "Saves time, reduces errors, scales with your business, and you own the source code.",
  },
  {
    num: "02",
    category: "Main",
    title: "UI/UX Design",
    tagline: "Design that people enjoy using.",
    image: "/services/ui-ux-service.png",
    description:
      "A product succeeds when users understand it instantly. Our UI/UX service focuses on research-backed, clean, and intuitive design. We study your users, map their journey, and create interfaces that look professional and make every action easy.",
    included: [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "Website and mobile app interface design",
      "Design systems (colours, fonts, components)",
      "Redesign and usability audit of existing products",
      "Developer-ready design files",
    ],
    bestFor: "Businesses launching a new product, or those with a website or app that feels outdated.",
    benefits: "Better first impression, easier navigation, higher customer engagement.",
  },
  {
    num: "03",
    category: "Main",
    title: "Survey Management",
    tagline: "Accurate field data, collected faster.",
    image: "/services/servay-service.png",
    description:
      "Reliable decisions need reliable data. We plan, run, and manage surveys from start to finish using digital tools instead of paper forms. Our process covers survey design, field team coordination, real-time data collection through mobile devices, and quality checks.",
    included: [
      "Survey planning and questionnaire design",
      "Mobile-based data collection tools",
      "Field team training and coordination",
      "Live progress monitoring",
      "Data validation and quality checks",
      "Final reports, dashboards, and summaries",
    ],
    bestFor: "Government departments, NGOs, research organizations, and corporates.",
    benefits: "Faster results, fewer errors, transparent tracking, and clean data.",
  },
  {
    num: "04",
    category: "Main",
    title: "GIS Solutions",
    tagline: "Turn location data into smart decisions.",
    image: "/services/gis-service.png",
    description:
      "GIS (Geographic Information System) connects information to places on a map. We help organizations collect, map, analyze, and visualize spatial data to improve planning and monitoring—especially useful for infrastructure, property, utilities, and urban planning.",
    included: [
      "Digital mapping and geo-tagging",
      "Spatial data collection and analysis",
      "Interactive web maps and GIS dashboards",
      "Asset, property, and infrastructure mapping",
      "Location-based reports",
      "GIS data integration with existing systems",
    ],
    bestFor: "Municipal bodies, planners, utility providers, real estate, and field-based organizations.",
    benefits: "Better planning, visual insights, accurate records, and easier monitoring.",
  },
  {
    num: "05",
    category: "Main",
    title: "Outsourcing & Manpower Services",
    tagline: "Skilled people, exactly when you need them.",
    image: "/services/manpower-service.png",
    description:
      "Hiring, training, and managing staff takes time and money. We provide trained, vetted professionals and project support so you can scale your team quickly without the hiring burden.",
    included: [
      "IT professionals and developers",
      "Data entry and back-office staff",
      "Project-based and long-term staffing",
      "Dedicated team for ongoing work",
      "Field and operations support",
      "Clear, transparent billing",
    ],
    bestFor: "Companies, institutions, and projects needing quick, flexible manpower.",
    benefits: "Lower hiring cost, faster team setup, flexibility, and reduced management effort.",
  },
  {
    num: "06",
    category: "Main",
    title: "Training Programs",
    tagline: "Practical skills that last.",
    image: "/services/training-service.png",
    description:
      "Our training programs focus on hands-on learning that people can use at work from day one. We design courses for students, working professionals, and institutions, delivered on-site or online.",
    included: [
      "Software and IT skills training",
      "Digital literacy programs",
      "Custom corporate and institutional training",
      "Workshops and bootcamps",
      "Practical projects and assessments",
      "Certificates of participation",
    ],
    bestFor: "Students, colleges, employees, schools, and organizations upskilling teams.",
    benefits: "Job-ready skills, higher team productivity, flexible schedule and format.",
  },
  {
    num: "07",
    category: "Main",
    title: "Clean India (Swachh Bharat) Consulting Services",
    tagline: "Technology-backed support for cleaner communities.",
    image: "/services/swachh-bharat.png",
    description:
      "We support cleanliness and sanitation initiatives by combining field expertise with digital tools. Our consulting covers programme planning, ground surveys, monitoring, and reporting with live data dashboards.",
    included: [
      "Programme planning and documentation",
      "Field surveys and inspections",
      "Digital tracking and monitoring tools",
      "Awareness and training support",
      "Data dashboards and progress reports",
      "Compliance and reporting assistance",
    ],
    bestFor: "Local bodies, institutions, NGOs, and organizations running sanitation programmes.",
    benefits: "Transparent monitoring, measurable results, better accountability.",
  },
  {
    num: "08",
    category: "Additional",
    title: "SEO & Digital Marketing",
    tagline: "Get found by customers who are already searching.",
    image: "/services/seo-service.png",
    description:
      "We improve your visibility on Google through on-page SEO, content strategy, and local search optimization, supported by social media and online campaigns focused on real leads and enquiries.",
    included: [
      "Keyword research and SEO audit",
      "On-page and technical SEO",
      "Google Business Profile setup",
      "Content and blog strategy",
      "Social media and ad campaigns",
      "Monthly performance reports",
    ],
    bestFor: "Local businesses, startups, and online stores.",
    benefits: "More traffic, more enquiries, long-term organic growth.",
  },
  {
    num: "09",
    category: "Additional",
    title: "Data Digitization",
    tagline: "From paper files to searchable digital records.",
    image: "/services/data-service.png",
    description:
      "We convert physical documents, registers, and forms into organized digital data through scanning, data entry, and indexing—with accuracy checks and fast search tools.",
    included: [
      "Document scanning and indexing",
      "Data entry and verification",
      "Digital record management systems",
      "Secure cloud storage and backup",
      "Excel and database conversion",
      "Record retrieval and search tools",
    ],
    bestFor: "Offices, schools, hospitals, government departments, and legal firms.",
    benefits: "Saves space, quick retrieval, better security, easier reporting.",
  },
  {
    num: "10",
    category: "Additional",
    title: "IT Consulting",
    tagline: "The right technology advice, before you spend.",
    image: "/services/service-software.png",
    description:
      "Our consultants review your needs, current systems, and budget, and recommend practical solutions with a clear roadmap—helping you decide what to build, what to buy, and what to skip.",
    included: [
      "Technology needs assessment",
      "Digital transformation roadmap",
      "Software and vendor selection advice",
      "System and security review",
      "Project planning and cost estimation",
      "Ongoing advisory support",
    ],
    bestFor: "Businesses planning digital upgrades or new software investments.",
    benefits: "Clear roadmap, smarter spending, lower technical risk.",
  },
  {
    num: "11",
    category: "Additional",
    title: "Research & Content Writing",
    tagline: "Data-driven research, clear analysis, and professionally written content.",
    image: "/services/data-service.png",
    description:
      "Whether you need a white paper, market feasibility study, survey data analysis report, or technical articles, our research team turns raw data and ideas into credible, publication-ready documents.",
    included: [
      "Research reports & white papers",
      "Market & feasibility studies",
      "Survey & data analysis reports",
      "Case studies & project documentation",
      "Technical & industry articles",
      "Literature review & editing support",
    ],
    bestFor: "Companies, startups, NGOs, government teams, and researchers.",
    benefits: "100% original content, credible sources, strict confidentiality, and revisions included.",
  },
];

export function ServicesCatalog() {
  const [filter, setFilter] = useState<ServiceCategory>("All");

  const visibleServices =
    filter === "All"
      ? servicesList
      : servicesList.filter((s) => s.category === filter);

  return (
    <section className="bg-[#F6DCE4]/35 py-14 dark:bg-[#3A1230]/30 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {(["All", "Main", "Additional"] as ServiceCategory[]).map((cat) => {
            const isActive = filter === cat;
            const label =
              cat === "All"
                ? "All Services (10)"
                : cat === "Main"
                  ? "Main Services (7)"
                  : "Additional Services (3)";
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${isActive
                    ? "bg-gradient-to-r from-[#762056] to-[#C8508E] text-white shadow-md"
                    : "border border-[#F6DCE4] bg-white text-[#14080E] hover:border-[#C8508E] dark:border-[#3A1230] dark:bg-[#14080E] dark:text-[#F6DCE4]"
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Alternating Editorial Zigzag List */}
        <div className="mt-14 space-y-16">
          {visibleServices.map((srv, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={srv.num}
                className="grid items-center gap-8 border-b border-[#F6DCE4] pb-14 last:border-b-0 last:pb-0 dark:border-[#3A1230] lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Block */}
                <div
                  className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <FadeIn direction={isReversed ? "right" : "left"}>
                    <div className="group relative overflow-hidden rounded-3xl border border-[#F6DCE4] bg-gradient-to-br from-[#3A1230] via-[#762056] to-[#C8508E] p-6 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1 dark:border-[#762056]/40 sm:p-7">
                      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/20 bg-white/10">
                        <Image
                          src={srv.image}
                          alt={srv.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#14080E]/75 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-[#14080E]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#F6DCE4] backdrop-blur-sm">
                          {srv.category} Service
                        </span>
                        <span className="absolute bottom-2 right-3 text-3xl font-black text-white/40">
                          {srv.num}
                        </span>
                      </div>

                      <div className="mt-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#FF8A5B]">
                          Best For
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#F6DCE4]">
                          {srv.bestFor}
                        </p>
                      </div>

                      <div className="mt-4 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF8A5B]">
                          Key Benefits
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/90">
                          {srv.benefits}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                </div>

                {/* Content Block */}
                <div
                  className={`lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <FadeIn direction={isReversed ? "left" : "right"} delayMs={80}>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#C8508E]">
                      {srv.num} · {srv.category} SERVICE
                    </p>
                    <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#14080E] dark:text-white sm:text-4xl">
                      {srv.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-[#762056] dark:text-[#FF8A5B] sm:text-base">
                      {srv.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#F6DCE4]/85 sm:text-base">
                      {srv.description}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#14080E] dark:text-white">
                        What&apos;s Included
                      </h3>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {srv.included.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-[#F6DCE4]/90 sm:text-sm"
                          >
                            <span className="mt-0.5 text-emerald-500">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#762056] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#3A1230] sm:text-sm"
                      >
                        Get a Quote →
                      </Link>
                    </div>
                  </FadeIn>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

