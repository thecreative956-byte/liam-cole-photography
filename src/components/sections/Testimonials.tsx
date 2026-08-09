"use client";

import { motion, useReducedMotion } from "framer-motion";

const testimonials = [
  {
    quote: "Liam has an eye I've never seen in 15 years of creative direction. He doesn't photograph people — he photographs who they are.",
    name: "SARAH CHEN",
    role: "Creative Director @ Vogue Living",
  },
  {
    quote: "Our campaign numbers went up 40% after Liam's shoot. The imagery didn't just look good, it converted.",
    name: "MARCUS WADE",
    role: "CMO @ Allure Skincare",
  },
  {
    quote: "We gave him 3 days and a vague brief. He came back with a series that won us a design award. Unforgettable.",
    name: "PRIYA NAIR",
    role: "Founder @ Studio Nair",
  },
  {
    quote: "Liam understood the emotion we wanted before we could explain it. That's rare.",
    name: "JAMES OKAFOR",
    role: "Music Director @ Republic Records",
  },
];

const Testimonials = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
        delayChildren: reduceMotion ? 0 : 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { x: -40, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
      },
    },
  };

  return (
    <section
      className="relative py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-black"
      aria-labelledby="testimonials-heading"
    >
      {/* Section Heading */}
      <motion.div
        className="text-center mb-16 md:mb-24"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: reduceMotion ? 0 : 0.8 }}
      >
        <p className="font-body text-xs tracking-widest uppercase text-white/40 mb-4">KIND WORDS</p>
        <h2
          id="testimonials-heading"
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white"
        >
          WHAT CLIENTS SAY
        </h2>
      </motion.div>

      {/* Testimonials Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={index}
            className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8 lg:col-span-1"
            variants={cardVariants}
            transition={{ delay: index * 0.1 }}
          >
            <p className="font-body text-xs tracking-widest uppercase text-white/30 mb-4">////</p>
            <blockquote className="font-body text-sm md:text-base text-white/80 leading-relaxed mb-6">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <footer>
              <p className="font-body text-sm font-bold uppercase text-white mb-1">
                {testimonial.name}
              </p>
              <p className="font-body text-xs text-white/40">
                {testimonial.role}
              </p>
            </footer>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
