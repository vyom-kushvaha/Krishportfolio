import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, BarChart3, GraduationCap, Menu, Target, X } from 'lucide-react';
import { ABOUT_DATA, SITE_INFO, type AboutHighlight } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HIGHLIGHT_ICONS = {
  education: GraduationCap,
  focus: BarChart3,
  goal: Target,
} as const;

const NAV_ITEMS = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'skills', num: '03', label: 'Skills' },
  { id: 'projects', num: '04', label: 'Projects' },
  { id: 'contact', num: '05', label: 'Contact' },
] as const;

const STAGE_EASE = [0.16, 1, 0.3, 1] as const;

export function useIsDesktopStage() {
  const query = '(min-width: 1024px)';
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

function StageHeader({ activeTab }: { activeTab: 'home' | 'about' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="relative z-30 mx-auto flex w-full max-w-[88rem] items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-7 lg:px-14 [@media(max-height:700px)]:pt-4 2xl:max-w-[100rem]">
        <a
          href="#home"
          className="inline-flex min-h-11 items-center text-[1.35rem] font-extrabold tracking-tight text-ink no-underline"
        >
          {SITE_INFO.mark}
        </a>

        {/* Full centered navigation on viewports > 768px */}
        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-5 text-sm min-[769px]:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.id === activeTab;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1.5 no-underline transition-colors ${
                  active ? 'font-medium text-ink' : 'font-normal text-ink-muted hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="stage-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-ink"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Social icons on > 768px */}
        <div className="hidden items-center gap-4 min-[769px]:flex">
          <a
            href="#contact"
            aria-label="GitHub profile (placeholder)"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-ink/90 transition-colors hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>
          <a
            href="#contact"
            aria-label="LinkedIn profile (placeholder)"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-ink/90 transition-colors hover:text-white"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
        </div>

        {/* Hamburger Menu button on <= 768px */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Open navigation menu"
          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-ink transition-colors hover:border-[#EB8A4E] hover:text-[#EB8A4E] min-[769px]:hidden"
        >
          <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
        </button>
      </header>

      {/* Accessible Drawer Overlay for <= 768px */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="hero-studio-bg fixed inset-0 z-[70] flex flex-col justify-between px-5 pb-10 pt-5 text-ink sm:px-10 sm:pt-7 min-[769px]:hidden"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center text-[1.35rem] font-extrabold tracking-tight text-ink no-underline"
              >
                {SITE_INFO.mark}
              </a>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-ink transition-colors hover:border-[#EB8A4E] hover:text-[#EB8A4E]"
              >
                <X size={20} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="my-auto divide-y divide-white/10 border-y border-white/10">
              {NAV_ITEMS.map((item) => {
                const active = item.id === activeTab;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between py-5 no-underline"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-[#EB8A4E]' : 'text-ink-muted'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-sans text-3xl font-bold tracking-tight transition-colors ${
                          active ? 'text-[#EB8A4E]' : 'text-ink group-hover:text-[#EB8A4E]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className={`transition-colors ${
                        active ? 'text-[#EB8A4E]' : 'text-ink-muted group-hover:text-[#EB8A4E]'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center justify-between gap-4 pt-4">
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-ink no-underline transition-colors hover:border-[#EB8A4E] hover:text-[#EB8A4E]"
                >
                  GitHub
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-ink no-underline transition-colors hover:border-[#EB8A4E] hover:text-[#EB8A4E]"
                >
                  LinkedIn
                </a>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">{SITE_INFO.name}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function AboutBioBlock() {
  return (
    <div>
      <span className="font-mono text-xs tracking-wider text-ink-muted">
        {ABOUT_DATA.indexLabel}
      </span>
      <h2 className="mt-2 font-sans text-[clamp(1.38rem,1.9vw,2.25rem)] font-bold leading-tight tracking-[-0.03em] text-ink xl:mt-2.5">
        {ABOUT_DATA.greetingLead}{' '}
        <span className="text-[#EB8A4E]">{ABOUT_DATA.greetingAccent}</span>
      </h2>
      <p className="mt-2.5 max-w-[33ch] text-[0.84rem] leading-relaxed text-ink-muted xl:mt-3.5 xl:text-[0.95rem]">
        {ABOUT_DATA.bio}
      </p>
      <div className="mt-4 h-[2.5px] w-9 rounded-full bg-[#EB8A4E] xl:mt-5" />
    </div>
  );
}

function HighlightRow({ item }: { item: AboutHighlight }) {
  const Icon = HIGHLIGHT_ICONS[item.id];
  return (
    <div className="flex items-start gap-3.5 xl:gap-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EB8A4E]/35 bg-[#EB8A4E]/[0.08] text-[#EB8A4E] xl:h-11 xl:w-11">
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <div>
        <div className="text-[0.84rem] font-bold text-ink xl:text-sm">{item.label}</div>
        <div className="mt-0.5 text-xs leading-snug text-ink-muted xl:text-sm">{item.value}</div>
        {item.meta && (
          <div className="mt-0.5 font-mono text-[11px] tracking-wide text-[#EB8A4E]/95">
            {item.meta}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Two-act Hero -> About stage that transitions smoothly at top of page,
 * then scrolls away naturally in document flow before Skills begins
 * (no sticky card-stack curtain overlap).
 */
function DesktopStickyStage() {
  const stageRef = useRef<HTMLElement>(null);
  const bgTypeRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const [aboutActive, setAboutActive] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const syncScene = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 900;
      const enterThreshold = Math.round(vh * 0.34);
      const exitThreshold = Math.round(vh * 0.24);
      setAboutActive((prev) => {
        if (y >= enterThreshold) return true;
        if (y <= exitThreshold) return false;
        return prev;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncScene);
    };

    syncScene();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-word-left', {
          x: -28,
          opacity: 0,
          duration: 0.75,
          clearProps: 'transform,opacity',
        })
          .from(
            '.hero-word-right',
            {
              x: 28,
              opacity: 0,
              duration: 0.75,
              clearProps: 'transform,opacity',
            },
            '<',
          )
          .from(
            '.hero-character-img',
            {
              y: 26,
              opacity: 0,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            '-=0.55',
          );

        if (
          window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
          bgTypeRef.current &&
          charRef.current
        ) {
          const typeX = gsap.quickTo(bgTypeRef.current, 'x', { duration: 0.6, ease: 'power2.out' });
          const typeY = gsap.quickTo(bgTypeRef.current, 'y', { duration: 0.6, ease: 'power2.out' });
          const charX = gsap.quickTo(charRef.current, 'x', { duration: 0.6, ease: 'power2.out' });

          const el = stageRef.current;
          const onMove = (e: PointerEvent) => {
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = Math.max(
              -0.5,
              Math.min(0.5, (e.clientY - rect.top) / window.innerHeight - 0.5),
            );
            typeX(nx * -12);
            typeY(ny * -7);
            charX(nx * 7);
          };

          el?.addEventListener('pointermove', onMove, { passive: true });
          return () => el?.removeEventListener('pointermove', onMove);
        }
      });
    },
    { scope: stageRef },
  );

  return (
    <div className="relative h-[245dvh] bg-[#141416]">
      <div id="home" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px" />
      <div
        id="about"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[55dvh] h-px"
      />

      <section
        ref={stageRef}
        aria-label="Introduction and About"
        className="sticky top-0 z-0 h-[100dvh] overflow-hidden bg-[#141416] text-ink"
      >
        <div className="hero-studio-bg relative flex h-full w-full flex-col justify-between">
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: aboutActive ? 1 : 0 }}
            transition={{ duration: 0.55, ease: STAGE_EASE }}
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 54% at 50% 56%, rgba(235, 138, 78, 0.1) 0%, rgba(20, 20, 24, 0.35) 55%, rgba(16, 16, 19, 0.72) 100%)',
            }}
          />

          <StageHeader activeTab={aboutActive ? 'about' : 'home'} />

          <div className="relative flex flex-1 items-end justify-center">
            <div ref={bgTypeRef} className="pointer-events-none absolute inset-0 z-10">
              {/* Act 1 Display Type — scales from 1024x640 compact laptops up to 2560x1080 ultra-wide */}
              <motion.div
                aria-hidden={aboutActive}
                initial={false}
                animate={{
                  opacity: aboutActive ? 0 : 1,
                  y: aboutActive ? -24 : 0,
                }}
                transition={{ duration: aboutActive ? 0.32 : 0.48, ease: STAGE_EASE }}
                className="absolute inset-x-0 top-[44%] mx-auto w-full max-w-[66rem] -translate-y-1/2 px-10 pr-16 lg:px-12 lg:pr-20 [@media(max-height:700px)]:top-[38%] 2xl:max-w-[78rem]"
              >
                <h1 className="flex items-center justify-between font-sans text-[clamp(3.8rem,7.2vw,8.5rem)] font-medium leading-none tracking-[-0.03em] text-ink/55">
                  <span className="hero-word-left select-none">Hi! I’m</span>
                  <span className="hero-word-right select-none">Krish</span>
                </h1>
              </motion.div>

              {/* Act 2 Display Type */}
              <motion.div
                aria-hidden={!aboutActive}
                initial={false}
                animate={{
                  opacity: aboutActive ? 1 : 0,
                  y: aboutActive ? 0 : 24,
                }}
                transition={{
                  duration: 0.5,
                  delay: aboutActive ? 0.08 : 0,
                  ease: STAGE_EASE,
                }}
                className="absolute inset-x-0 top-[42%] mx-auto w-full max-w-[64rem] -translate-y-1/2 px-10 pr-16 lg:px-12 lg:pr-20 [@media(max-height:700px)]:top-[31%] 2xl:max-w-[74rem]"
              >
                <div className="flex items-center justify-between font-sans text-[clamp(3.6rem,7vw,8.2rem)] font-medium italic leading-none tracking-[-0.03em] text-ink/55">
                  <span className="select-none">{ABOUT_DATA.displayLeft}</span>
                  <span className="select-none">{ABOUT_DATA.displayRight}</span>
                </div>
              </motion.div>
            </div>

            {/* Centered Character Portrait */}
            <motion.div
              initial={false}
              animate={{
                scale: aboutActive ? 0.94 : 1,
                y: aboutActive ? 14 : 0,
              }}
              transition={{ duration: 0.55, ease: STAGE_EASE }}
              className="relative z-20 flex w-full origin-bottom justify-center"
            >
              <div ref={charRef} className="flex w-full justify-center px-4">
                <img
                  src={SITE_INFO.characterImage}
                  alt={SITE_INFO.characterAlt}
                  width={1270}
                  height={1378}
                  className="hero-character-img pointer-events-none block h-[73dvh] max-h-[760px] w-auto select-none object-contain object-bottom xl:h-[76dvh] [@media(max-height:700px)]:h-[71dvh] 2xl:max-h-[820px]"
                />
              </div>
            </motion.div>

            {/* Act 2 Flanking Copy — clears portrait & right rail even on 1024x640 */}
            <div className="pointer-events-none absolute inset-0 z-30 mx-auto w-full max-w-[88rem] px-8 lg:px-14 2xl:max-w-[100rem]">
              <motion.div
                aria-hidden={!aboutActive}
                initial={false}
                animate={{
                  opacity: aboutActive ? 1 : 0,
                  x: aboutActive ? 0 : -26,
                  y: aboutActive ? 0 : 12,
                }}
                transition={{
                  duration: 0.5,
                  delay: aboutActive ? 0.14 : 0,
                  ease: STAGE_EASE,
                }}
                className={`absolute bottom-[10%] left-8 max-w-[17rem] lg:left-14 xl:bottom-[15%] xl:max-w-[21.5rem] [@media(max-height:700px)]:bottom-[7%] ${
                  aboutActive ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <AboutBioBlock />
              </motion.div>

              <motion.div
                aria-hidden={!aboutActive}
                initial={false}
                animate={{
                  opacity: aboutActive ? 1 : 0,
                  x: aboutActive ? 0 : 26,
                  y: aboutActive ? 0 : 12,
                }}
                transition={{
                  duration: 0.5,
                  delay: aboutActive ? 0.16 : 0,
                  ease: STAGE_EASE,
                }}
                className={`absolute bottom-[11%] right-16 space-y-3 lg:right-20 xl:bottom-[16%] xl:right-24 xl:space-y-5 [@media(max-height:700px)]:bottom-[8%] ${
                  aboutActive ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                {ABOUT_DATA.highlights.map((item) => (
                  <HighlightRow key={item.id} item={item} />
                ))}
              </motion.div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-studio via-studio/60 to-transparent"
            />
          </div>

          {/* Bottom-right Scroll Cue — leaves clean room for SectionRail */}
          <motion.div
            initial={false}
            animate={{ opacity: aboutActive ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            className={`absolute inset-x-0 bottom-5 z-40 mx-auto flex max-w-[88rem] items-center justify-end px-10 pr-16 text-xs text-ink-muted sm:bottom-6 lg:px-14 lg:pr-20 2xl:max-w-[100rem] ${
              aboutActive ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <a
              href="#about"
              tabIndex={aboutActive ? -1 : 0}
              className="inline-flex min-h-9 items-center gap-1.5 text-ink/75 no-underline transition-colors hover:text-ink"
            >
              <span>Scroll</span>
              <ArrowDown size={13} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/** Sequential layout for Tablet (768x1024), Mobile (390x844), and reduced motion. */
function SequentialHeroAndAbout({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.seq-hero-word', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        })
        .from(
          '.seq-hero-img',
          {
            y: 26,
            opacity: 0,
            duration: 0.78,
            clearProps: 'transform,opacity',
          },
          '-=0.4',
        )
        .from(
          '.seq-hero-cue',
          {
            opacity: 0,
            y: 8,
            duration: 0.45,
            clearProps: 'transform,opacity',
          },
          '-=0.35',
        );

      gsap.from('.seq-about-reveal', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] },
  );

  return (
    <div ref={containerRef}>
      <section
        id="home"
        aria-label="Introduction"
        className="hero-studio-bg relative flex min-h-[100dvh] flex-col justify-between overflow-hidden text-ink"
      >
        {/* Subtle studio halo behind portrait on mobile/tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 46% at 50% 66%, rgba(235, 138, 78, 0.12) 0%, rgba(235, 138, 78, 0.03) 48%, transparent 76%)',
          }}
        />

        <StageHeader activeTab="home" />

        {/* Flex column guarantees stacked Hero text stays cleanly ABOVE Krish on Tablet & Mobile */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between pt-8 sm:pt-12">
          <h1 className="relative z-10 px-8 text-center font-sans tracking-[-0.035em] sm:px-10">
            <span className="seq-hero-word block text-[clamp(2rem,6.5vw,3.15rem)] font-medium leading-[1.08] text-ink/55">
              Hi! I’m
            </span>
            <span className="seq-hero-word block text-[clamp(3.75rem,15vw,5.8rem)] font-semibold leading-[0.95] text-ink/75">
              Krish
            </span>
          </h1>

          <div className="relative z-20 mt-3 flex w-full justify-center px-3 sm:mt-4 sm:px-4">
            <img
              src={SITE_INFO.characterImage}
              alt={SITE_INFO.characterAlt}
              width={1270}
              height={1378}
              className="seq-hero-img pointer-events-none block h-[55dvh] max-h-[500px] w-auto select-none object-contain object-bottom sm:h-[60dvh] sm:max-h-[600px]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-studio via-studio/70 to-transparent"
          />
        </div>

        <div className="seq-hero-cue relative z-40 mx-auto flex w-full max-w-[88rem] items-center justify-end px-5 pb-5 pr-12 text-xs text-ink-muted sm:px-10 sm:pb-6 sm:pr-14">
          <a
            href="#about"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-studio/70 px-3.5 py-1.5 text-ink/85 no-underline backdrop-blur-sm transition-colors hover:border-[#EB8A4E] hover:text-ink"
          >
            <span>Scroll</span>
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        id="about"
        aria-label="About Me"
        className="hero-studio-bg relative overflow-hidden border-t border-white/10 py-20 text-ink sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 50% at 50% 35%, rgba(235, 138, 78, 0.08) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[88rem] px-5 pr-12 sm:px-10 sm:pr-14 lg:px-14">
          <div className="seq-about-reveal flex items-center gap-4">
            <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EB8A4E]">
              {ABOUT_DATA.indexLabel} Profile
            </span>
            <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
          </div>

          <div className="seq-about-reveal mt-4 text-center font-sans text-[clamp(3.2rem,13vw,5.4rem)] font-medium italic leading-none tracking-[-0.03em] text-ink/60">
            {ABOUT_DATA.displayLeft}{' '}
            <span className="text-ink/40">{ABOUT_DATA.displayRight}</span>
          </div>

          <div className="mt-10 grid gap-9 md:mt-12 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12">
            <div className="seq-about-reveal">
              <AboutBioBlock />
              <a
                href="#skills"
                className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-ink no-underline transition-colors hover:border-[#EB8A4E] hover:text-[#EB8A4E]"
              >
                <span>Explore Skills</span>
                <ArrowDown size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="seq-about-reveal divide-y divide-white/10 border-y border-white/10">
              {ABOUT_DATA.highlights.map((item) => (
                <div key={item.id} className="py-4 first:pt-4 last:pb-4">
                  <HighlightRow item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function HeroAboutStage() {
  const isDesktop = useIsDesktopStage();
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (isDesktop && !prefersReducedMotion) {
    return <DesktopStickyStage />;
  }

  return <SequentialHeroAndAbout reducedMotion={prefersReducedMotion} />;
}
