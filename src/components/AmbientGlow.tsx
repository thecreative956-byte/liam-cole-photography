"use client";

import { motion } from "framer-motion";

interface AmbientGlowProps {
  className?: string;
  variant?: "hero" | "about" | "default";
}

export default function AmbientGlow({
  className = "",
  variant = "default",
}: AmbientGlowProps) {
  const glows = variant === "hero" ? [
    {
      className: "animate-float-1",
      style: {
        top: "10%",
        left: "5%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-2",
      style: {
        bottom: "15%",
        right: "8%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-3",
      style: {
        top: "50%",
        left: "50%",
        width: "700px",
        height: "700px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-4",
      style: {
        top: "20%",
        right: "15%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)",
      },
    },
  ] : variant === "about" ? [
    {
      className: "animate-float-1",
      style: {
        top: "0",
        left: "0",
        width: "500px",
        height: "500px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-2",
      style: {
        bottom: "0",
        right: "0",
        width: "450px",
        height: "450px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-3",
      style: {
        top: "50%",
        left: "50%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)",
      },
    },
  ] : [
    {
      className: "animate-float-1",
      style: {
        top: "10%",
        left: "10%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-2",
      style: {
        bottom: "10%",
        right: "10%",
        width: "350px",
        height: "350px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)",
      },
    },
    {
      className: "animate-float-3",
      style: {
        top: "50%",
        left: "50%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)",
      },
    },
  ];

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {glows.map((glow, index) => (
        <motion.div
          key={index}
          className={`${glow.className} absolute rounded-full blur-[160px] opacity-[0.06]`}
          style={glow.style}
          initial={false}
          animate={{
            scale: [1, 1.1, 0.9, 1],
            x: ["0%", "3%", "-2%", "0%"],
            y: ["0%", "-2%", "3%", "0%"],
          }}
          transition={{
            duration: 12 + index * 3,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}