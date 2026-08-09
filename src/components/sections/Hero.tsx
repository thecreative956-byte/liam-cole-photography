"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AmbientGlow from "@/components/AmbientGlow";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
        delayChildren: reduceMotion ? 0 : 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.8,
      },
    },
  };

  return (
    <section
      className="relative min-h-screen flex items-end justify-between px-6 pb-12 md:pb-20 lg:px-12 overflow-x-hidden overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Pure black background + drifting white radial glow blobs (no photo) */}
      <div className="absolute inset-0 z-0 bg-black" aria-hidden="true">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.08] animate-drift-1"
            style={{
              background: "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.06] animate-drift-2"
            style={{
              background: "radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] rounded-full blur-[120px] opacity-[0.07] animate-drift-3"
            style={{
              background: "radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute top-1/3 right-1/3 w-[450px] h-[450px] rounded-full blur-[120px] opacity-[0.05] animate-drift-4"
            style={{
              background: "radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Ambient Glow */}
      <AmbientGlow variant="hero" />

      {/* Hero Content */}
      <motion.div
        className="relative z-10 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Name + Avatar wrapper */}
        <div className="relative" style={{ width: '100%' }}>
          <motion.h1
            id="hero-heading"
            className="font-display leading-none tracking-tighter text-white font-black"
            variants={itemVariants}
            style={{
              fontSize: 'clamp(100px, 22vw, 320px)',
              lineHeight: '0.85',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              position: 'relative',
              zIndex: 0,
            }}
          >
            <span className="block">LIAM</span>
            <span className="block">COLE</span>
          </motion.h1>

          {/* Profile Avatar - absolute centered between the two name lines */}
          <motion.div
            variants={itemVariants}
            transition={{ delay: 0.3 }}
          >
            <div
              className="hero-avatar cursor-pointer"
              style={{
                filter: 'grayscale(100%)',
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                borderRadius: '16px',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(0%)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translate(-50%, -50%) scale(1.03)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.filter = 'grayscale(100%)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translate(-50%, -50%) scale(1)';
              }}
            >
              <Image
                src="/images/profile/avatar.jpg"
                alt="Liam Cole - Photographer"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 112px, 224px"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Text Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mt-16 md:mt-0">
          {/* Bottom Left: Status + Bio */}
          <motion.div className="max-w-xs" variants={itemVariants}>
            <p className="font-body text-xs tracking-widest uppercase text-white/60 mb-2">
              Current Status
            </p>
            <p className="font-body text-sm text-white/70 leading-relaxed">
              Open for bookings — Spring 2026
            </p>
            <p className="font-body text-sm text-white/60 leading-relaxed mt-4">
              I'm a New York-based photographer with over 8 years capturing the world through a lens that turns ordinary moments into lasting impressions.
            </p>
          </motion.div>

          {/* Bottom Right: Location + Availability */}
          <motion.div className="text-right max-w-xs" variants={itemVariants}>
            <p className="font-body text-xs tracking-widest uppercase text-white/60 mb-2">
              Location & Availability
            </p>
            <p className="font-body text-sm text-white/70 leading-relaxed">
              Based in New York. Working globally.
            </p>
            <p className="font-body text-sm text-white/60 leading-relaxed mt-4">
              Available for editorial, portrait & commercial work worldwide.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 font-body text-xs tracking-widest uppercase scroll-indicator-fix"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        aria-hidden="true"
      >
        <span>Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
