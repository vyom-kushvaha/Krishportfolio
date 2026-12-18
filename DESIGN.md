# Design System — Krish Kushvaha Portfolio

## Visual Identity & Surfaces

- **Primary Studio Charcoal (`--color-studio`)**: `#151517` with center radial hero glow (`#2B2B2F` -> `#141416`).
- **Elevated Card & Panel Surfaces**: `#1D1D20` (`--color-studio-card`) and `#18181B` / `#1A1A1D`, framed with subtle `rgba(255, 255, 255, 0.1)` hairline borders.
- **Typography Ink**: Pure crisp white (`#F4F4F5`), muted silver-zinc (`#A1A1AA`), translucent hero display text (`rgba(244, 244, 245, 0.55)`), and subtle warm studio rim accent (`#E6B89C`).

## Typography

- **Primary & Display (`--font-sans`)**: `Manrope` (400, 500, 600, 700, 800), tight `-0.025em` to `-0.03em` tracking, `text-wrap: balance` on headings.
- **Tabular Metadata (`--font-mono`)**: `Azeret Mono` (400, 500) with `tabular-nums` strictly on timeline periods, project years, and metrics.

## Hero & Motion Grammar

- **Hero Depth Sandwich**: Matte charcoal radial gradient background -> oversized translucent `"Hi! I’m   Krish"` layer (`z-10`) -> alpha-matted foreground character cutout anchored flush to bottom (`z-20`).
- **Motion**: GSAP staggered entrance and gentle `quickTo` pointer parallax (gated under `prefers-reduced-motion: no-preference`), paired with Framer Motion `layoutId` tab underlines and shared-element case-study modal transitions under `<MotionConfig reducedMotion="user">`.

## Asset Provenance

- `public/images/krish-hero-character.png`: Alpha-matted cutout derived from user-supplied character reference (`media_1797607991769_1fb4e699.jpg`) via local `rembg` (`u2net`) segmentation and 2x Lanczos sharpening.
- `public/images/work-01.jpg`–`work-04.jpg`, `atelier-study.jpg`: placeholder visual plates generated via `image-generator`.
