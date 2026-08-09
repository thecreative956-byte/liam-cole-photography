DELETE the Hero component and replace it completely with this. Read the reference carefully:

The layout is:
- Full black screen with animated glow background
- Name "LIAM" and "COLE" are TWO LINES, centered, each line fills ~90% of viewport width
- The avatar image floats ON TOP of both lines combined, centered over the junction where the two lines meet
- Bottom left: small status text. Bottom right: small location text
- The name text is CENTERED (text-align: center, margin: 0 auto)

The KEY difference from before: the name container takes FULL WIDTH and the text is centered inside it. The avatar is position:absolute centered over the whole name block.

Replace src/components/sections/Hero.tsx with EXACTLY this:

---

'use client'

import Image from 'next/image'
import { useRef } from 'react'

export default function Hero() {
  const avatarRef = useRef<HTMLDivElement>(null)

  return (
    <section style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '80px 32px 48px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* GLOW BLOBS */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-5%', left: '-5%', width: '55vw', height: '55vw', background: 'radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 65%)', filter: 'blur(80px)', animation: 'glow1 14s ease-in-out infinite alternate' }} />
        <div style={{ position: 'absolute', top: '10%', right: '-10%', width: '45vw', height: '45vw', background: 'radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 65%)', filter: 'blur(100px)', animation: 'glow2 18s ease-in-out infinite alternate' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '20%', width: '60vw', height: '30vw', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 65%)', filter: 'blur(120px)', animation: 'glow3 12s ease-in-out infinite alternate' }} />
        <div style={{ position: 'absolute', top: '40%', left: '35%', width: '30vw', height: '30vw', background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 65%)', filter: 'blur(90px)', animation: 'glow1 20s ease-in-out infinite alternate-reverse' }} />
      </div>

      {/* SPACER for navbar */}
      <div />

      {/* CENTER NAME BLOCK */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        textAlign: 'center',
        lineHeight: '0.88',
      }}>
        {/* LIAM */}
        <div style={{
          fontSize: 'clamp(80px, 19vw, 280px)',
          fontWeight: 900,
          color: '#f0ede6',
          letterSpacing: '-0.02em',
          fontFamily: 'Anton, Impact, sans-serif',
          display: 'block',
          lineHeight: '0.88',
        }}>
          LIAM
        </div>

        {/* COLE */}
        <div style={{
          fontSize: 'clamp(80px, 19vw, 280px)',
          fontWeight: 900,
          color: '#f0ede6',
          letterSpacing: '-0.02em',
          fontFamily: 'Anton, Impact, sans-serif',
          display: 'block',
          lineHeight: '0.88',
        }}>
          COLE
        </div>

        {/* AVATAR — absolutely centered ON TOP of both name lines */}
        <div
          ref={avatarRef}
          onMouseEnter={() => {
            if (avatarRef.current) {
              avatarRef.current.style.filter = 'grayscale(0%)'
              avatarRef.current.style.transform = 'translate(-50%, -50%) scale(1.05)'
            }
          }}
          onMouseLeave={() => {
            if (avatarRef.current) {
              avatarRef.current.style.filter = 'grayscale(100%)'
              avatarRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
            }
          }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'clamp(130px, 13vw, 210px)',
            height: 'clamp(130px, 13vw, 210px)',
            borderRadius: '18px',
            overflow: 'hidden',
            filter: 'grayscale(100%)',
            transition: 'filter 0.4s ease, transform 0.4s ease',
            zIndex: 20,
            cursor: 'pointer',
          }}
        >
          <Image
            src="/images/profile/avatar.jpg"
            alt="Liam Cole"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        width: '100%',
        flexWrap: 'wrap',
        gap: '24px',
        marginTop: '48px',
      }}>
        <div style={{ maxWidth: '360px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Current Status
          </p>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', marginBottom: '10px', fontWeight: 500 }}>
            Open for bookings — Spring 2026
          </p>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.7 }}>
            I'm a New York-based photographer with over 8 years capturing the world through a lens that turns ordinary moments into lasting impressions.
          </p>
        </div>

        <div style={{ textAlign: 'right', maxWidth: '360px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Location & Availability
          </p>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', marginBottom: '10px', fontWeight: 500 }}>
            Based in New York. Working globally.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.7 }}>
            Available for editorial, portrait & commercial work worldwide.
          </p>
        </div>
      </div>

    </section>
  )
}

---

Also add these to globals.css if missing:

@keyframes glow1 {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(4%, 6%) scale(1.2); }
}
@keyframes glow2 {
  from { transform: translate(0, 0) scale(1.1); }
  to { transform: translate(-5%, 4%) scale(0.85); }
}
@keyframes glow3 {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(3%, -5%) scale(1.15); }
}

html, body { overflow-x: hidden; }

---

MOBILE: On screens below 640px, add this to globals.css:

@media (max-width: 640px) {
  .hero-bottom-row {
    flex-direction: column !important;
    text-align: left !important;
  }
  .hero-bottom-row > div:last-child {
    text-align: left !important;
  }
}

And add className="hero-bottom-row" to the bottom row div.

DO NOT TOUCH any other component. Only Hero.tsx and globals.css.