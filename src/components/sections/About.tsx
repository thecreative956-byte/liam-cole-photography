"use client";

import { motion, useReducedMotion } from "framer-motion";
import AmbientGlow from "@/components/AmbientGlow";

const bioParagraphs = [
  "I'm a New York-based photographer with over 8 years capturing the world through a lens that turns ordinary moments into lasting impressions.",
  "My work spans editorial portraiture, commercial campaigns, and raw street documentary. I believe every frame should make you feel something before you understand it.",
  "Currently working with independent brands, magazines, and artists who aren't afraid of honesty in their visuals.",
];

const skills = [
  {
    label: "Camera Systems",
    items: ["Sony A7R V", "Leica M11", "Hasselblad X2D", "Fujifilm GFX 100S", "Canon R5"],
  },
  {
    label: "Specialties",
    items: [
      "Editorial Portrait",
      "Street Documentary",
      "Commercial Campaign",
      "Fine Art Print",
      "Fashion Editorial",
      "Brand Identity",
    ],
  },
  {
    label: "Post Production",
    items: ["Adobe Lightroom", "Capture One", "Photoshop", "DaVinci Resolve", "Final Cut Pro"],
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
        delayChildren: reduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
      },
    },
  };

  return (
    <section
      className="relative py-24 md:py-32 lg:py-40 px-5 md:px-12 bg-[#0a0a0a]"
      aria-labelledby="about-heading"
    >
      <AmbientGlow variant="about" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="grid md:grid-cols-2 gap-12 md:gap-20 items-start"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Column - About Text */}
          <motion.div className="space-y-6" variants={itemVariants}>
            <p className="font-body text-xs tracking-widest uppercase text-white/40">ABOUT</p>
            <motion.h2
              id="about-heading"
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white"
              variants={itemVariants}
            >
              I BUILD IMAGES THAT MAKE YOU FEEL.
            </motion.h2>
            <motion.div className="space-y-4" variants={itemVariants}>
              {bioParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="font-body text-sm md:text-base text-white/60 leading-relaxed"
                  variants={itemVariants}
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Skills (Sticky) */}
          <motion.div
            className="hidden md:block sticky top-24 self-start space-y-10"
            variants={itemVariants}
          >
            {skills.map((group, groupIndex) => (
              <motion.div key={group.label} variants={itemVariants} transition={{ delay: groupIndex * 0.1 }}>
                <p className="font-body text-xs tracking-widest uppercase text-white/40 mb-3 relative pl-4 before:content-['/'] before:absolute before:left-0 before:text-white/40">
                  {group.label}
                </p>
                <p className="font-body text-sm text-white/60 leading-relaxed">
                  {group.items.join(", ")}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Mobile Skills - visible only on mobile */}
        <motion.div className="md:hidden mt-12 space-y-8" variants={itemVariants}>
          {skills.map((group, groupIndex) => (
            <motion.div key={group.label} variants={itemVariants} transition={{ delay: groupIndex * 0.1 }}>
              <p className="font-body text-xs tracking-widest uppercase text-white/40 mb-2 relative pl-4 before:content-['/'] before:absolute before:left-0 before:text-white/40">
                {group.label}
              </p>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                {group.items.join(", ")}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}