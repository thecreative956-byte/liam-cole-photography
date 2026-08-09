"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Wait for preloader to complete
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between flex-nowrap whitespace-nowrap"
      initial={{ opacity: 0, y: -20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      role="navigation"
      aria-label="Main navigation"
    >
      <Link
        href="/book"
        className="group relative px-3 py-2 text-[10px] tracking-widest uppercase font-body text-white border border-white/40 hover:bg-white hover:text-black transition-all duration-300 ease-out"
        aria-label="Book a shoot"
      >
        BOOK A SHOOT
      </Link>

      <div className="flex items-center gap-4 flex-nowrap">
        <Link
          href="https://instagram.com/liamcole"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-widest uppercase font-body text-white/70 hover:text-white transition-colors duration-300"
          aria-label="Instagram"
        >
          Instagram
        </Link>
        <Link
          href="/contact"
          className="text-[10px] tracking-widest uppercase font-body text-white/70 hover:text-white transition-colors duration-300"
          aria-label="Contact"
        >
          Contact
        </Link>
      </div>
    </motion.nav>
  );
}