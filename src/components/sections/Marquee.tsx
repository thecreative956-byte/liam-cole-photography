"use client";

import Image from "next/image";

const marqueeImages = [
  { src: "/images/projects/series-01.jpg", alt: "Faces of the Forgotten" },
  { src: "/images/projects/series-02.jpg", alt: "Chrome & Skin" },
  { src: "/images/projects/series-03.jpg", alt: "Neon Cartography" },
  { src: "/images/projects/series-04.jpg", alt: "Still Life in Motion" },
  { src: "/images/projects/series-05.jpg", alt: "The Brand Sessions" },
  { src: "/images/projects/series-06.jpg", alt: "Off Grid" },
];

export default function Marquee() {
  // Duplicate the array for seamless loop
  const allImages = [...marqueeImages, ...marqueeImages];

  return (
    <section className="relative py-16 md:py-20 bg-black overflow-hidden" aria-label="Project showcase marquee">
      <div className="flex animate-marquee whitespace-nowrap will-change-transform" role="list" aria-label="Project images">
        {allImages.map((image, index) => (
          <div
            key={index}
            className="inline-flex items-center shrink-0 mx-3 md:mx-4"
            role="listitem"
          >
            <div className="relative w-[144px] h-[192px] md:w-[220px] md:h-[300px] rounded-xl overflow-hidden transition-transform duration-500 hover:scale-[1.03] cursor-pointer group">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white font-body text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.alt}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gradient masks on sides for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" aria-hidden="true" />
    </section>
  );
}