"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";

const words = ["Capturing.", "Storytelling.", "Feeling."];

export default function Preloader() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showBlob, setShowBlob] = useState(true);
  const blobRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Check if preloader has been shown this session
    const hasSeenPreloader = sessionStorage.getItem("hasSeenPreloader");
    if (hasSeenPreloader) {
      setShowPreloader(false);
      return;
    }

    const blob = blobRef.current;
    if (!blob) return;

    // Create GSAP timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setShowBlob(false);
        // Fade out preloader after blob exits
        gsap.to("#preloader", {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.5,
          ease: "power2.out",
          onComplete: () => {
            setShowPreloader(false);
            sessionStorage.setItem("hasSeenPreloader", "true");
          },
        });
      },
    });

    // Blob animation: scale 0.1 -> 1 -> 0, y 0 -> -120vh
    tl.to(blob, {
      scale: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
    })
      .to(blob, {
        scale: 0,
        y: "-120vh",
        duration: 0.6,
        ease: "power2.in",
      });

    // Typewriter effect for words
    let wordIndex = 0;
    const wordElement = document.getElementById("preloader-word");

    const cycleWords = () => {
      if (wordIndex >= words.length) return;

      const word = words[wordIndex];
      let charIndex = 0;

      const typeChar = () => {
        if (!wordElement) return;
        if (charIndex <= word.length) {
          wordElement.textContent = word.slice(0, charIndex);
          charIndex++;
          setTimeout(typeChar, 600 / word.length);
        } else {
          // Hold word for a moment then fade out
          setTimeout(() => {
            gsap.to(wordElement, {
              opacity: 0,
              duration: 0.3,
              ease: "power2.out",
              onComplete: () => {
                wordIndex++;
                if (wordIndex < words.length) {
                  gsap.set(wordElement, { opacity: 1 });
                  setTimeout(cycleWords, 200);
                }
              },
            });
          }, 400);
        }
      };

      gsap.set(wordElement, { opacity: 1 });
      typeChar();
    };

    // Start word cycling after a brief delay
    setTimeout(cycleWords, 300);

    timelineRef.current = tl;

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  if (!showPreloader) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        id="preloader"
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.5 } }}
        role="region"
        aria-label="Loading portfolio"
      >
        <div className="flex flex-col items-center gap-6">
          <motion.p
            id="preloader-word"
            className="font-body text-xs md:text-sm tracking-widest text-white/60 uppercase"
            initial={{ opacity: 0 }}
            style={{ minWidth: "120px", textAlign: "center" }}
          />
          <div
            ref={blobRef}
            className="w-20 h-20 md:w-32 md:h-32 bg-white/10 rounded-full"
            style={{
              transformOrigin: "center center",
              willChange: "transform",
            }}
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}