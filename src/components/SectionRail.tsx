import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const SECTIONS = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'skills', label: 'Skills', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export function SectionRail() {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const targetIdxRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const measureActive = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + vh >= docHeight - 48) {
        setActiveId('contact');
        return;
      }

      for (const id of ['contact', 'projects', 'skills'] as const) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.48) {
          setActiveId(id);
          return;
        }
      }

      const isDesktopMotion =
        window.matchMedia('(min-width: 1024px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (isDesktopMotion) {
        const enterThreshold = Math.round(vh * 0.34);
        const exitThreshold = Math.round(vh * 0.24);
        setActiveId((prev) => {
          if (scrollY >= enterThreshold) return 'about';
          if (scrollY <= exitThreshold) return 'home';
          return prev === 'about' ? 'about' : 'home';
        });
      } else {
        const aboutEl = document.getElementById('about');
        setActiveId(aboutEl && aboutEl.getBoundingClientRect().top <= vh * 0.48 ? 'about' : 'home');
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measureActive);
    };

    const onScrollEnd = () => {
      targetIdxRef.current = null;
      measureActive();
    };

    measureActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, []);

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);
  const onLightSurface = activeId === 'projects';

  const goTo = (id: SectionId) => {
    const nextIdx = SECTIONS.findIndex((s) => s.id === id);
    let top = 0;

    if (id !== 'home') {
      const el = document.getElementById(id);
      if (!el) return;
      top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
    }

    targetIdxRef.current = nextIdx;
    setActiveId(id);

    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      targetIdxRef.current = null;
    }, 850);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  const stepSection = (delta: -1 | 1) => {
    const baseIdx = targetIdxRef.current ?? activeIndex;
    const nextIdx = Math.max(0, Math.min(SECTIONS.length - 1, baseIdx + delta));
    if (nextIdx !== baseIdx) goTo(SECTIONS[nextIdx].id);
  };

  return (
    <aside
      aria-label="Section progress navigation"
      className={`pointer-events-none fixed right-2 top-1/2 z-50 flex -translate-y-1/2 flex-col items-end gap-2 md:right-4 md:gap-4 lg:right-6 ${
        onLightSurface ? 'surface-light' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => stepSection(-1)}
        disabled={activeIndex <= 0}
        aria-label="Previous section"
        className={`pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-colors md:h-8 md:w-8 ${
          onLightSurface
            ? 'border-black/15 bg-white/85 text-[#52525B]'
            : 'border-white/15 bg-studio/75 text-ink-muted'
        } ${
          activeIndex <= 0
            ? 'cursor-default opacity-30'
            : onLightSurface
              ? 'cursor-pointer hover:border-black/40 hover:text-[#141417]'
              : 'cursor-pointer hover:border-white/35 hover:text-ink'
        }`}
      >
        <ArrowUp className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true" />
      </button>

      <nav aria-label="Page sections" className="pointer-events-auto flex flex-col items-end gap-0.5 md:gap-1.5">
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => goTo(sec.id)}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`Jump to ${sec.label}`}
              className="group flex h-5 cursor-pointer items-center justify-end gap-2.5 bg-transparent pl-2 pr-0.5 md:h-7 md:pl-3"
            >
              <span
                className={`pointer-events-none hidden translate-x-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:inline-block ${
                  onLightSurface
                    ? 'border border-black/10 bg-white/95 shadow-sm'
                    : 'bg-studio-elevated/95'
                } ${
                  isActive
                    ? onLightSurface
                      ? 'text-[#BA4912]'
                      : 'text-[#EB8A4E]'
                    : onLightSurface
                      ? 'text-[#52525B]'
                      : 'text-ink-muted'
                }`}
              >
                {sec.num} {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ease-out ${
                  isActive
                    ? `h-[2px] w-4 md:h-[2.5px] md:w-7 ${
                        onLightSurface ? 'bg-[#BA4912]' : 'bg-[#EB8A4E]'
                      }`
                    : `h-[1.5px] w-2 md:h-[2px] md:w-3.5 ${
                        onLightSurface
                          ? 'bg-black/25 md:group-hover:w-6 group-hover:bg-[#BA4912]/80 group-focus-visible:bg-[#BA4912]/80 md:group-focus-visible:w-6'
                          : 'bg-white/30 md:group-hover:w-6 group-hover:bg-[#EB8A4E]/80 group-focus-visible:bg-[#EB8A4E]/80 md:group-focus-visible:w-6'
                      }`
                }`}
              />
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => stepSection(1)}
        disabled={activeIndex >= SECTIONS.length - 1}
        aria-label="Next section"
        className={`pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-colors md:h-8 md:w-8 ${
          onLightSurface
            ? 'border-black/15 bg-white/85 text-[#52525B]'
            : 'border-white/15 bg-studio/75 text-ink-muted'
        } ${
          activeIndex >= SECTIONS.length - 1
            ? 'cursor-default opacity-30'
            : onLightSurface
              ? 'cursor-pointer hover:border-black/40 hover:text-[#141417]'
              : 'cursor-pointer hover:border-white/35 hover:text-ink'
        }`}
      >
        <ArrowDown className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true" />
      </button>
    </aside>
  );
}
