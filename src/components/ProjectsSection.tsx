import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { WORKS_DATA, type WorkCase } from '../data/portfolio';

const CARD_STOP_PROGRESS = [0.06, 0.35, 0.65, 0.94] as const;

function useIsDesktopProjects() {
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

function ProjectCardContent({
  item,
  index,
  onSelect,
}: {
  item: WorkCase;
  index: number;
  onSelect: (work: WorkCase) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="forced-border group block w-full cursor-pointer rounded-[28px] border border-black/[0.08] bg-white p-4 text-left shadow-[0_20px_50px_rgba(18,18,22,0.08)] transition-colors hover:border-[#BA4912]/50"
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#141416]">
        <img
          src={item.image}
          alt={item.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-b border-black/10 pb-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs tabular-nums text-[#BA4912]">
            0{index + 1}
          </span>
          <h3 className="text-xl font-bold tracking-tight text-[#141417] transition-colors group-hover:text-[#BA4912] sm:text-2xl">
            {item.title}
          </h3>
        </div>
        <span className="inline-flex max-w-full items-center gap-1.5 font-mono text-xs tabular-nums text-[#52525B]">
          <span>
            {item.domain} · {item.year}
          </span>
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#BA4912]"
          />
        </span>
      </div>

      <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#52525B]">
        {item.thesis}
      </p>
    </button>
  );
}

/**
 * Light Curtain-Card section rising over dimmed dark About stage,
 * then scrolling aligned horizontal cards one-by-one from left to right.
 */
function DesktopHorizontalProjects({ onSelect }: { onSelect: (work: WorkCase) => void }) {
  const runwayRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const maxShiftMV = useMotionValue(1400);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const updateMetrics = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = viewportRef.current.clientWidth;
      maxShiftMV.set(Math.max(0, trackWidth - viewportWidth));
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', updateMetrics, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [maxShiftMV]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    let idx = 0;
    if (p >= 0.78) idx = 3;
    else if (p >= 0.5) idx = 2;
    else if (p >= 0.21) idx = 1;
    if (idx !== activeCard) setActiveCard(idx);
  });

  const trackX = useTransform([scrollYProgress, maxShiftMV], ([p, max]: number[]) => {
    const t = Math.max(0, Math.min(1, (p - 0.06) / (0.94 - 0.06)));
    return -max * t;
  });

  const barScaleX = useTransform(scrollYProgress, (p) => {
    const t = Math.max(0, Math.min(1, (p - 0.06) / (0.94 - 0.06)));
    return 0.22 + t * 0.78;
  });

  const jumpToCard = (idx: number) => {
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollRange = runwayRef.current.offsetHeight - window.innerHeight;
    const targetProgress = CARD_STOP_PROGRESS[idx] ?? 0.06;
    window.scrollTo({
      top: Math.round(runwayTop + scrollRange * targetProgress),
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={runwayRef}
      id="projects"
      aria-label="Selected Projects"
      className="surface-light relative h-[290dvh] border-t border-black/[0.08] bg-gradient-to-b from-[#f5f5f7] via-[#f2f2f5] to-[#ededf1] text-[#141417]"
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden pb-6 pt-12 xl:pb-10 xl:pt-20 [@media(max-height:700px)]:pb-5 [@media(max-height:700px)]:pt-9">
        <div className="mx-auto w-full max-w-[88rem] px-10 pr-20 lg:px-14 lg:pr-24 2xl:max-w-[100rem]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-6 lg:mb-7 [@media(max-height:700px)]:mb-4">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#52525B]">/ 04</span>
              <h2 className="mt-2 font-sans text-[clamp(1.75rem,1.3rem+2.2vw,3.3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#141417]">
                Selected <span className="text-[#BA4912]">Projects</span>
              </h2>
              <p className="mt-2 max-w-[46ch] text-sm text-[#52525B]">
                Placeholder case studies spanning data analytics, systems optimization, and
                forecasting — scroll or step through one by one.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-[#BA4912]">
                  0{activeCard + 1}
                </span>
                <div className="h-[2px] w-24 overflow-hidden rounded-full bg-black/15">
                  <motion.div
                    style={{ scaleX: barScaleX }}
                    className="h-full origin-left bg-[#BA4912]"
                  />
                </div>
                <span className="font-mono text-xs tabular-nums text-[#52525B]">
                  0{WORKS_DATA.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToCard(Math.max(0, activeCard - 1))}
                  disabled={activeCard <= 0}
                  aria-label="Previous project"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141417] transition-colors ${
                    activeCard <= 0
                      ? 'cursor-default opacity-30'
                      : 'cursor-pointer hover:border-[#BA4912] hover:text-[#BA4912]'
                  }`}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCard(Math.min(WORKS_DATA.length - 1, activeCard + 1))}
                  disabled={activeCard >= WORKS_DATA.length - 1}
                  aria-label="Next project"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141417] transition-colors ${
                    activeCard >= WORKS_DATA.length - 1
                      ? 'cursor-default opacity-30'
                      : 'cursor-pointer hover:border-[#BA4912] hover:text-[#BA4912]'
                  }`}
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div ref={viewportRef} className="overflow-visible">
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="flex w-max items-stretch gap-8 will-change-transform xl:gap-10"
            >
              {WORKS_DATA.map((item, idx) => (
                <article
                  key={item.id}
                  className="w-[min(35rem,56dvh)] shrink-0 xl:w-[min(40rem,62dvh)] [@media(max-height:700px)]:w-[min(32rem,54dvh)]"
                >
                  <ProjectCardContent item={item} index={idx} onSelect={onSelect} />
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Clean touch/reduced-motion horizontal carousel without vertical scroll pinning. */
function CarouselProjects({
  reducedMotion,
  onSelect,
}: {
  reducedMotion: boolean;
  onSelect: (work: WorkCase) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const stepRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    const next = Math.max(0, Math.min(WORKS_DATA.length - 1, activeCard + dir));
    const cards = railRef.current.querySelectorAll('article');
    const target = cards[next];
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActiveCard(next);
    }
  };

  const jumpToMobileCard = (idx: number) => {
    if (!railRef.current) return;
    const clamped = Math.max(0, Math.min(WORKS_DATA.length - 1, idx));
    const cards = railRef.current.querySelectorAll('article');
    const target = cards[clamped];
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActiveCard(clamped);
    }
  };

  const progressRatio = (activeCard + 1) / WORKS_DATA.length;

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="surface-light border-t border-black/[0.08] bg-gradient-to-b from-[#f5f5f7] via-[#f2f2f5] to-[#ededf1] py-20 text-[#141417] sm:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 pr-12 sm:px-10 sm:pr-14 lg:px-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#52525B]">/ 04</span>
            <h2 className="mt-2 font-sans text-[clamp(2rem,1.4rem+2.8vw,3.3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#141417]">
              Selected <span className="text-[#BA4912]">Projects</span>
            </h2>
            <p className="mt-2 max-w-[44ch] text-sm text-[#52525B] sm:text-base">
              Placeholder case studies — swipe or step sideways through each card.
            </p>
          </div>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs tabular-nums text-[#BA4912]">
                0{activeCard + 1}
              </span>
              <div className="h-[2px] w-20 overflow-hidden rounded-full bg-black/15">
                <div
                  className="h-full origin-left bg-[#BA4912] transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-[#52525B]">
                0{WORKS_DATA.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepRail(-1)}
                disabled={activeCard <= 0}
                aria-label="Previous project"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141417] transition-colors ${
                  activeCard <= 0 ? 'opacity-30' : 'cursor-pointer hover:border-[#BA4912]'
                }`}
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepRail(1)}
                disabled={activeCard >= WORKS_DATA.length - 1}
                aria-label="Next project"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141417] transition-colors ${
                  activeCard >= WORKS_DATA.length - 1
                    ? 'opacity-30'
                    : 'cursor-pointer hover:border-[#BA4912]'
                }`}
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={() => {
            if (!railRef.current) return;
            const cards = railRef.current.querySelectorAll('article');
            const railLeft = railRef.current.getBoundingClientRect().left;
            let closest = 0;
            let bestDist = Infinity;
            cards.forEach((c, idx) => {
              const dist = Math.abs(c.getBoundingClientRect().left - railLeft);
              if (dist < bestDist) {
                bestDist = dist;
                closest = idx;
              }
            });
            if (closest !== activeCard) setActiveCard(closest);
          }}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pr-12 sm:-mx-10 sm:gap-6 sm:px-10 sm:pr-14"
        >
          {WORKS_DATA.map((item, idx) => {
            const isCurrent = idx === activeCard;
            return (
              <article
                key={item.id}
                className={`w-[82vw] max-w-[26rem] shrink-0 snap-start transition-opacity duration-300 sm:w-[70vw] sm:max-w-[28rem] ${
                  isCurrent ? 'opacity-100' : 'opacity-70'
                }`}
              >
                <ProjectCardContent item={item} index={idx} onSelect={onSelect} />
              </article>
            );
          })}
        </div>

        {/* Clean tappable dot indicators */}
        <div className="mt-4 flex items-center justify-center gap-2 pr-2" role="tablist" aria-label="Project slides">
          {WORKS_DATA.map((item, idx) => {
            const active = idx === activeCard;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View project ${idx + 1}: ${item.title}`}
                onClick={() => jumpToMobileCard(idx)}
                className={`h-1.5 cursor-pointer rounded-full border-0 transition-all duration-300 ${
                  active ? 'w-7 bg-[#BA4912]' : 'w-1.5 bg-black/20 hover:bg-black/40'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const isDesktop = useIsDesktopProjects();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selected, setSelected] = useState<WorkCase | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const selectedIndex = selected
    ? WORKS_DATA.findIndex((w) => w.id === selected.id)
    : -1;

  const stepSelected = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const next = (selectedIndex + dir + WORKS_DATA.length) % WORKS_DATA.length;
    setSelected(WORKS_DATA[next]);
  };

  return (
    <>
      {isDesktop && !prefersReducedMotion ? (
        <DesktopHorizontalProjects onSelect={setSelected} />
      ) : (
        <CarouselProjects reducedMotion={prefersReducedMotion} onSelect={setSelected} />
      )}

      {/* Daylight Gallery Case Study Overlay */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="surface-light fixed inset-0 z-[90] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="forced-border max-h-[90dvh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-black/10 bg-white text-[#141417] shadow-2xl sm:rounded-[32px]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/10 bg-white/95 px-5 py-4 backdrop-blur sm:px-6">
                <span className="font-mono text-xs tabular-nums text-[#BA4912]">
                  {selected.domain} · {selected.year} (Placeholder)
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  autoFocus
                  aria-label="Close case study"
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-black/20 bg-transparent px-4 py-1.5 text-xs font-medium text-[#141417] transition-colors hover:border-[#141417] hover:bg-black/5"
                >
                  <span>Close</span>
                  <X size={14} aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#141416]">
                    <img
                      src={selected.image}
                      alt={selected.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-y border-black/10 py-4">
                    {selected.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-xl font-bold tabular-nums text-[#141417] sm:text-2xl">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#52525B]">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 font-mono text-xs leading-relaxed text-[#52525B]">
                    {selected.stackLine}
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <h2
                    id="project-modal-title"
                    className="text-3xl font-bold tracking-tight text-[#141417] sm:text-4xl"
                  >
                    {selected.title}
                  </h2>

                  <div className="border-t border-black/10 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BA4912]">
                      Premise
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A] sm:text-base">
                      {selected.premise}
                    </p>
                  </div>

                  <div className="border-t border-black/10 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BA4912]">
                      Architecture
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A] sm:text-base">
                      {selected.architecture}
                    </p>
                  </div>

                  <div className="border-t border-black/10 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BA4912]">
                      Resolution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A] sm:text-base">
                      {selected.resolution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => stepSelected(-1)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 bg-transparent text-sm text-[#3F3F46] transition-colors hover:text-[#141417]"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepSelected(1)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 bg-transparent text-sm text-[#3F3F46] transition-colors hover:text-[#141417]"
                >
                  <span>Next</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
