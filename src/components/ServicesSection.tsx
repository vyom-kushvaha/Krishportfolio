import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BarChart3, Check, Code2, LineChart } from 'lucide-react';
import { SERVICE_OFFERINGS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICE_ICONS = {
  analytics: BarChart3,
  reporting: LineChart,
  engineering: Code2,
} as const;

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(SERVICE_OFFERINGS[0].id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.services-reveal', {
          opacity: 0,
          y: 18,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const activeService =
    SERVICE_OFFERINGS.find((s) => s.id === activeId) ?? SERVICE_OFFERINGS[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = -1;
    if (e.key === 'ArrowDown') next = (idx + 1) % SERVICE_OFFERINGS.length;
    else if (e.key === 'ArrowUp')
      next = (idx - 1 + SERVICE_OFFERINGS.length) % SERVICE_OFFERINGS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SERVICE_OFFERINGS.length - 1;

    if (next !== -1) {
      e.preventDefault();
      const target = SERVICE_OFFERINGS[next];
      setActiveId(target.id);
      document.getElementById(`service-row-${target.id}`)?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Capabilities and Services"
      className="surface-light relative overflow-hidden border-t border-black/10 bg-white pb-32 pt-24 text-[#141417] sm:pb-40 sm:pt-32"
    >
      <div className="relative mx-auto max-w-[88rem] px-5 pr-12 sm:px-10 sm:pr-14 lg:px-14 lg:pr-24 2xl:max-w-[100rem]">
        <div className="services-reveal mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#52525B]">/ 04</span>
            <h2 className="mt-2 font-sans text-[clamp(2rem,1.4rem+2.8vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#141417]">
              Capabilities <span className="text-[#BA4912]">&amp; Services</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#52525B] sm:text-base">
            Focused on analytical depth, clean data modeling, and dependable software execution.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Left Interactive Capability Index */}
          <div
            role="tablist"
            aria-label="Capabilities"
            aria-orientation="vertical"
            className="services-reveal divide-y divide-black/10 border-y border-black/12"
          >
            {SERVICE_OFFERINGS.map((service, idx) => {
              const selected = service.id === activeId;
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? BarChart3;

              return (
                <div key={service.id} className="relative">
                  <button
                    id={`service-row-${service.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-6 pl-4 pr-2 text-left transition-colors sm:py-7 sm:pl-5"
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          selected
                            ? 'bg-[#BA4912]/12 text-[#BA4912]'
                            : 'bg-[#F4F4F6] text-[#52525B] group-hover:text-[#141417]'
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
                      </span>

                      <div>
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`font-mono text-xs tabular-nums transition-colors ${
                              selected ? 'text-[#BA4912]' : 'text-[#52525B]'
                            }`}
                          >
                            {service.num}
                          </span>
                          <span
                            className={`font-sans text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                              selected
                                ? 'text-[#141417]'
                                : 'text-[#3F3F46] group-hover:text-[#141417]'
                            }`}
                          >
                            {service.title}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#52525B] sm:text-sm">
                          {service.stack.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-200 ${
                        selected
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#BA4912] opacity-100'
                          : 'text-[#52525B] opacity-35 group-hover:text-[#141417] group-hover:opacity-100'
                      }`}
                    />
                  </button>

                  {selected && (
                    <motion.span
                      layoutId="active-service-rail"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute bottom-3 left-0 top-3 w-[2.5px] rounded-full bg-[#BA4912]"
                    />
                  )}

                  {/* Mobile / Tablet Inline Accordion Details (< lg) */}
                  {selected && (
                    <div className="pb-6 pl-5 pr-2 sm:pl-[4.75rem] lg:hidden">
                      <p className="text-sm leading-relaxed text-[#52525B]">
                        {service.description}
                      </p>
                      <ul className="mt-4 divide-y divide-black/10 border-t border-black/10">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-[#141417]"
                          >
                            <Check size={14} className="shrink-0 text-[#BA4912]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Single Soft Alabaster Spotlight Stage (no inner nested boxes) */}
          <div className="services-reveal hidden lg:block">
            <div className="rounded-[28px] bg-[#F5F5F7] p-8 xl:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  id={`service-panel-${activeService.id}`}
                  role="tabpanel"
                  aria-labelledby={`service-row-${activeService.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-5">
                    <span className="font-mono text-xs tabular-nums tracking-wider text-[#BA4912]">
                      CAPABILITY {activeService.num} / 03
                    </span>
                    <span className="font-mono text-xs text-[#52525B]">
                      {activeService.stack.join(' · ')}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#141417] xl:text-[1.85rem]">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[#52525B]">
                    {activeService.description}
                  </p>

                  <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
                    {activeService.deliverables.map((item, i) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-4 py-3.5 text-sm font-medium text-[#141417]"
                      >
                        <span className="flex items-center gap-3">
                          <Check size={14} className="shrink-0 text-[#BA4912]" aria-hidden="true" />
                          <span>{item}</span>
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-[#52525B]">
                          0{i + 1}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#52525B]">
                      Available for 2026 analyst &amp; engineering roles
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#141417] px-5 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-[#BA4912]"
                    >
                      <span>Discuss a role</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
