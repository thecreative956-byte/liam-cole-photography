Fix ONLY the hero section layout. Two specific problems:

## PROBLEM 1: Name doesn't fill full viewport width

Currently "LIAM" and "COLE" are left-aligned and only take up ~35% of the screen width. They need to fill the FULL viewport width edge-to-edge like the reference site.

Fix: Use fluid font sizing that scales with viewport width:

In the hero section, find the name lines and replace their font-size with this:

"LIAM" and "COLE" should each be on their own line with:
- font-size: clamp(100px, 22vw, 320px) on desktop
- The text must span from left edge to right edge of the screen
- font-weight: 900
- line-height: 0.85
- letter-spacing: -0.02em
- color: white
- Do NOT use Tailwind text-[X] classes for this — use inline style={{ fontSize: 'clamp(100px, 22vw, 320px)', lineHeight: '0.85', fontWeight: 900, letterSpacing: '-0.02em' }} so it actually scales with viewport

If the text still doesn't fill edge to edge, switch approach: use CSS width: 100% on each line's container and font-size: 22vw directly. The goal is the letters touch or nearly touch both sides.

## PROBLEM 2: Avatar is NOT centered between the two name lines

Currently the avatar is floating to the right, not overlapping the name. It needs to be:
- Absolutely centered horizontally AND vertically between "LIAM" and "COLE"
- The name container div must be: position: relative, width: 100%
- "LIAM" = first child div, display: block
- "COLE" = second child div, display: block  
- Avatar wrapper = position: absolute, top: 50%, left: 50%, transform: translate(-50%, -50%), z-index: 10
- The name text lines must have z-index: 0 and position: relative so avatar sits on top

The correct structure is:
```jsx
<div style={{ position: 'relative', width: '100%' }}>
  <div style={{ fontSize: 'clamp(100px, 22vw, 320px)', fontWeight: 900, lineHeight: 0.85, color: 'white' }}>
    LIAM
  </div>
  {/* Avatar absolutely centered between the two lines */}
  <div style={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 10,
    width: 'clamp(140px, 12vw, 220px)',
    height: 'clamp(140px, 12vw, 220px)',
    borderRadius: '16px',
    overflow: 'hidden',
    filter: 'grayscale(100%)',
    transition: 'filter 0.4s ease, transform 0.4s ease',
  }}
  onMouseEnter={e => {
    e.currentTarget.style.filter = 'grayscale(0%)'
    e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.04)'
  }}
  onMouseLeave={e => {
    e.currentTarget.style.filter = 'grayscale(100%)'
    e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'
  }}
  >
    <Image src="/images/profile/avatar.jpg" alt="Liam Cole" fill style={{ objectFit: 'cover' }} />
  </div>
  <div style={{ fontSize: 'clamp(100px, 22vw, 320px)', fontWeight: 900, lineHeight: 0.85, color: 'white' }}>
    COLE
  </div>
</div>
```

## PROBLEM 3: Mobile — name still overflows and avatar overlaps badly

On mobile (below 768px), the font-size clamp must go smaller:
- Change the clamp to: clamp(72px, 26vw, 320px) — this makes it smaller on narrow screens but still fills the width
- Avatar on mobile: clamp(100px, 22vw, 160px) for width and height
- Add overflow: hidden to the hero section so nothing bleeds out horizontally

Also on mobile the "SCROLL" text and arrow are overlapping the location text — fix by adding margin-bottom: 60px to the bottom content area or moving the scroll indicator to be absolute bottom-center of the section with z-index above content.

## DO NOT CHANGE:
- Background (keep pure black + ambient glows)
- Navbar
- Bottom text (current status, location)  
- Any other section
- Animations

Only fix the name sizing, avatar centering, and mobile overflow.