"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Faces of the Forgotten",
    description: "Documentary portrait series shot across 7 cities, exploring the lives of people displaced by urban gentrification.",
    tags: ["DOCUMENTARY", "PORTRAIT", "EDITORIAL"],
    image: "/images/projects/series-01.jpg",
    alt: "Faces of the Forgotten - Documentary portrait series",
  },
  {
    number: "02",
    title: "Chrome & Skin",
    description: "Commercial campaign for a luxury skincare brand blending metallic textures with raw human emotion.",
    tags: ["COMMERCIAL", "FASHION", "BEAUTY"],
    image: "/images/projects/series-02.jpg",
    alt: "Chrome & Skin - Commercial beauty campaign",
  },
  {
    number: "03",
    title: "Neon Cartography",
    description: "A street photography series through Tokyo, Seoul, and Bangkok at night.",
    tags: ["STREET", "NIGHT", "URBAN"],
    image: "/images/projects/series-03.jpg",
    alt: "Neon Cartography - Night street photography",
  },
  {
    number: "04",
    title: "Still Life in Motion",
    description: "Fine art editorial exploring stillness and movement in a single exposure.",
    tags: ["FINE ART", "EDITORIAL", "LONG EXPOSURE"],
    image: "/images/projects/series-04.jpg",
    alt: "Still Life in Motion - Fine art long exposure",
  },
  {
    number: "05",
    title: "The Brand Sessions",
    description: "Identity portraits for 12 independent New York founders and creatives.",
    tags: ["PORTRAIT", "BRANDING", "IDENTITY"],
    image: "/images/projects/series-05.jpg",
    alt: "The Brand Sessions - Identity portraits",
  },
  {
    number: "06",
    title: "Off Grid",
    description: "30-day documentary project living off the grid in remote Patagonia.",
    tags: ["DOCUMENTARY", "LANDSCAPE", "TRAVEL"],
    image: "/images/projects/series-06.jpg",
    alt: "Off Grid - Patagonia documentary",
  },
];

const Projects = () => {
  const reduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { y: 80, opacity: 0 },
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
      className="relative py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-black"
      aria-labelledby="projects-heading"
    >
      {/* Section Heading */}
      <motion.div
        className="text-center mb-16 md:mb-24"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: reduceMotion ? 0 : 0.8 }}
      >
        <h2
          id="projects-heading"
          className="font-display text-section-heading leading-none tracking-tighter text-white font-black mb-6"
          style={{ fontSize: "clamp(5rem, 15vw, 18rem)" }}
        >
          MY WORK
        </h2>
        <p className="font-body text-sm md:text-base tracking-widest uppercase text-white/50 max-w-2xl mx-auto">
          Six series. One obsession. The truth in every frame.
        </p>
      </motion.div>

      {/* Project Cards */}
      <div className="max-w-7xl mx-auto space-y-8 md:space-y-12">
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.article
              key={project.number}
              className={`relative bg-[#111111] rounded-2xl overflow-hidden ${isEven ? "md:flex" : "md:flex-row-reverse"}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Image Side */}
              <div className="relative w-full md:w-1/2 h-52 md:min-h-[500px] lg:min-h-[550px]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
                {/* Top corner buttons */}
                <div className="absolute top-6 right-6 flex gap-2 z-10">
                  <button
                    className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/90 transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                  {/* GitHub mark SVG (inline to avoid missing lucide icon) */}
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.3-1.72-1.3-1.72-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.06 11.06 0 012.9-.39c.98 0 1.97.13 2.9.39 2.2-1.5 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.28 5.68.42.36.79 1.08.79 2.18 0 1.57-.01 2.83-.01 3.22 0 .31.21.68.8.56A11.52 11.52 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
                  </svg>
                  </button>
                  <button
                    className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/90 transition-colors"
                    aria-label={`View ${project.title} live`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Text Side */}
              <div className="relative w-full md:w-1/2 flex flex-col justify-center p-5 md:p-12 lg:p-16">
                <div className="max-w-lg">
                  <p className="font-body text-xs tracking-widest uppercase text-white/30 mb-4">
                    {project.number}
                  </p>
                  <h3 className="font-display text-xl md:text-3xl lg:text-4xl font-bold leading-tight text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm md:text-base text-white/60 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-body text-xs tracking-[0.2em] uppercase text-white/40 px-3 py-1 border border-white/10 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
