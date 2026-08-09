"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Footer" className="w-full py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
        <div className="w-full md:w-1/3 text-left">
          <span className="font-display font-semibold text-white">LIAM COLE</span>
        </div>

        <div className="w-full md:w-1/3 text-center">
          <span>© {year} Liam Cole. All rights reserved.</span>
        </div>

        <div className="w-full md:w-1/3 text-right">
          <div className="flex items-center justify-end gap-4">
            <Link href="https://instagram.com/liamcole" aria-label="Liam Cole on Instagram" className="text-white/80 hover:text-white">
              Instagram
            </Link>
            <Link href="mailto:hello@liamcole.com" aria-label="Email Liam Cole" className="text-white/80 hover:text-white">
              hello@liamcole.com
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
