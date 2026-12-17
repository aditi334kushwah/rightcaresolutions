import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-[#3A1230] bg-[#14080E] text-[#F6DCE4]/85"
    >
      {/* Top gradient accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B]" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Socials */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white/95 px-3 py-1.5 shadow-sm"
            >
              <Image
                src="/logo.png"
                alt="Right Care Solutions"
                width={180}
                height={60}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-lg font-semibold text-[#FF8A5B]">
              Technology with Right Care Solutions.
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#F6DCE4]/70">
              Reliable websites, custom software, and digital solutions built
              with honest pricing, full ownership, and dedicated support.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  label: "LinkedIn",
                  href: "#",
                  icon: (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  ),
                },
                {
                  label: "Instagram",
                  href: "#",
                  icon: (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  href: "#",
                  icon: (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3A1230] bg-[#3A1230]/60 text-[#F6DCE4] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8A5B] hover:bg-[#FF8A5B] hover:text-[#14080E]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF8A5B]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Packages", href: "/packages" },
                { label: "Clients", href: "/clients" },
                { label: "Research", href: "/research" },
                { label: "Contact", href: "/contact" },
                { label: "Career", href: "/careers" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[#F6DCE4]/80 transition-colors hover:text-[#FF8A5B]"
                  >
                    <span className="text-[#C8508E]">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF8A5B]">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                "Website Design & Development",
                "Custom Software & Web Apps",
                "E-commerce Solutions",
                "SEO & Digital Marketing",
                "Data Digitization",
                "IT Consulting & Training",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-[#F6DCE4]/80 transition-colors hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8508E]" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF8A5B]">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3A1230] text-[#FF8A5B]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] text-[#F6DCE4]/60">Phone</div>
                  <div>+91 90278 11488</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3A1230] text-[#C8508E]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] text-[#F6DCE4]/60">Email</div>
                  <div>info@sdvedutech.in</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3A1230] text-[#C8508E]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] text-[#F6DCE4]/60">Office</div>
                  <div>01, FF, STPI IT Park Sector D, Shastri Puram, Sikandra, Agra, UP</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#3A1230] pt-8 text-xs text-[#F6DCE4]/60 sm:flex-row">
          <p>© 2026 Right Care Solutions. All rights reserved.</p>
          <p>Fixed Pricing · Full Ownership · Dedicated Support</p>
        </div>
      </div>
    </footer>
  );
}

