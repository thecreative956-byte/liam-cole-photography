"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorOuterRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check for touch device
    const checkTouchDevice = () => {
      setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
    };

    checkTouchDevice();
    window.addEventListener("resize", checkTouchDevice);

    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    const cursorOuter = cursorOuterRef.current;

    if (!cursor || !cursorOuter) return;

    // Set initial position to center of screen
    cursorPos.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    // GSAP quickTo for smooth following
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3.out" });
    const xToOuter = gsap.quickTo(cursorOuter, "x", { duration: 0.25, ease: "power3.out" });
    const yToOuter = gsap.quickTo(cursorOuter, "y", { duration: 0.25, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    // Event listeners for hover detection
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Delegate hover events on interactive elements
    const interactiveElements = "a, button, [role='button'], input, textarea, select, .cursor-hover";
    document.addEventListener("mouseover", (e) => {
      const target = e.target as HTMLElement;
      if (target.matches(interactiveElements) || target.closest(interactiveElements)) {
        handleHoverStart();
      }
    });
    document.addEventListener("mouseout", (e) => {
      const target = e.target as HTMLElement;
      if (target.matches(interactiveElements) || target.closest(interactiveElements)) {
        handleHoverEnd();
      }
    });

    // Animation loop
    let rafId: number;
    const animate = () => {
      if (!isTouchDevice) {
        // Smooth interpolation
        cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.2;
        cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.2;

        xTo(cursorPos.current.x);
        yTo(cursorPos.current.y);
        xToOuter(cursorPos.current.x);
        yToOuter(cursorPos.current.y);
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", checkTouchDevice);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <style jsx global>{`
        .cursor-hover,
        a,
        button,
        [role="button"],
        input,
        textarea,
        select {
          cursor: none !important;
        }
      `}</style>
      <div
        ref={cursorOuterRef}
        className={`fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[9999] transition-all duration-300 mix-blend-difference ${
          isHovering ? "w-10 h-10 -translate-x-1/2 -translate-y-1/2" : "w-3 h-3 -translate-x-1/2 -translate-y-1/2"
        } ${isVisible ? "opacity-100" : "opacity-0"}`}
        style={{
          transform: "translate(-50%, -50%)",
          willChange: "transform, width, height",
        }}
        aria-hidden="true"
      />
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] transition-all duration-200 ${
          isHovering ? "w-6 h-6 -translate-x-1/2 -translate-y-1/2" : "w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2"
        } ${isVisible ? "opacity-100" : "opacity-0"}`}
        style={{
          transform: "translate(-50%, -50%)",
          willChange: "transform, width, height",
        }}
        aria-hidden="true"
      />
    </>
  );
}