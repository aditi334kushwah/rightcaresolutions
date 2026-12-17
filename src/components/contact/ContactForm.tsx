"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#C8508E]/40 bg-white p-8 text-center shadow-lg dark:border-[#FF8A5B]/40 dark:bg-[#3A1230]/50 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#762056] text-white">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-5 text-2xl font-extrabold text-[#14080E] dark:text-white">
          Thank you! We&apos;ve received your request.
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#F6DCE4]/85">
          Our team will review your requirements and get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-[#762056] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3A1230]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#F6DCE4] bg-white p-7 shadow-lg dark:border-[#3A1230] dark:bg-[#14080E] sm:p-9"
    >
      <h2 className="text-2xl font-extrabold text-[#14080E] dark:text-white">
        Request a Free Quote
      </h2>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-[#F6DCE4]/75">
        Share your requirements and we&apos;ll reply with a clear plan and fixed-price quote.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#762056] dark:text-[#FF8A5B]">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="e.g. Rajesh Sharma"
            className="mt-1.5 w-full rounded-xl border border-[#F6DCE4] bg-[#FDFBFC] px-4 py-3 text-sm text-[#14080E] outline-none transition-colors focus:border-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:text-white dark:focus:border-[#FF8A5B]"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#762056] dark:text-[#FF8A5B]">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-xl border border-[#F6DCE4] bg-[#FDFBFC] px-4 py-3 text-sm text-[#14080E] outline-none transition-colors focus:border-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:text-white dark:focus:border-[#FF8A5B]"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#762056] dark:text-[#FF8A5B]">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-[#F6DCE4] bg-[#FDFBFC] px-4 py-3 text-sm text-[#14080E] outline-none transition-colors focus:border-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:text-white dark:focus:border-[#FF8A5B]"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-[#762056] dark:text-[#FF8A5B]">
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            className="mt-1.5 w-full rounded-xl border border-[#F6DCE4] bg-[#FDFBFC] px-4 py-3 text-sm text-[#14080E] outline-none transition-colors focus:border-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:text-white dark:focus:border-[#FF8A5B]"
          >
            <option>Website Design &amp; Development</option>
            <option>Custom Software &amp; Web Apps</option>
            <option>E-commerce Solutions</option>
            <option>SEO &amp; Digital Marketing</option>
            <option>Data Digitization</option>
            <option>IT Consulting &amp; Training</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#762056] dark:text-[#FF8A5B]">
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your goals, timeline, and any specific features you need..."
          className="mt-1.5 w-full rounded-xl border border-[#F6DCE4] bg-[#FDFBFC] px-4 py-3 text-sm text-[#14080E] outline-none transition-colors focus:border-[#762056] dark:border-[#3A1230] dark:bg-[#3A1230]/40 dark:text-white dark:focus:border-[#FF8A5B]"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#762056] via-[#C8508E] to-[#FF8A5B] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span>Send Message</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}

