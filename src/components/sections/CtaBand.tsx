"use client";

import Link from "next/link";

export default function CtaBand() {
  return (
    <section
      aria-label="Call to action"
      className="w-full bg-[#0d0d0d] border-y border-white/10 py-16 px-6 text-center"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-white">
          <span className="block">LET'S MAKE SOMETHING</span>
          <span className="block animate-text-shimmer bg-gradient-to-r from-white/80 via-white/40 to-white/80 bg-clip-text text-transparent">
            WORTH REMEMBERING.
          </span>
        </h2>

        <p className="mt-6 text-white/60 max-w-2xl mx-auto">Available for editorial, portrait &amp; commercial work worldwide.</p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="mailto:hello@liamcole.com"
            aria-label="Send an email to Liam Cole"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm tracking-widest text-white/90 hover:bg-white hover:text-black transition"
          >
            SEND AN EMAIL
          </Link>

          <Link
            href="mailto:book@liamcole.com"
            aria-label="Book a call with Liam Cole"
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-95 transition"
          >
            BOOK A CALL
          </Link>
        </div>
      </div>
    </section>
  );
}
