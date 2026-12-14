import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Fragment, useEffect, useRef, useState } from 'react';
import {
  siAudi,
  siBmw,
  siCitroen,
  siDacia,
  siFiat,
  siFord,
  siHyundai,
  siJeep,
  siKia,
  siMini,
  siNissan,
  siOpel,
  siPeugeot,
  siPorsche,
  siRenault,
  siSeat,
  siSkoda,
  siSuzuki,
  siToyota,
  siVolkswagen,
  siVolvo,
} from 'simple-icons';

const kpis = [
  {
    target: 12,
    start: 0,
    prefix: '',
    suffix: '+',
    label: 'On-Site Services',
    live: false,
  },
  {
    target: 24,
    start: 0,
    prefix: '',
    suffix: '/7',
    label: 'Rabat Dispatch',
    live: true,
  },
  {
    target: 45,
    start: 90,
    prefix: '< ',
    suffix: ' min',
    label: 'Avg. Rabat Arrival',
    live: false,
  },
];

function AnimatedMetricValue({
  start,
  target,
  prefix,
  suffix,
}: {
  start: number;
  target: number;
  prefix: string;
  suffix: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? target : start);

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      if (shouldReduceMotion) setDisplay(target);
      return;
    }

    const controls = animate(start, target, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, start, target, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="text-[1.65rem] sm:text-[1.95rem] font-semibold tracking-[-0.03em] leading-none text-[#001A50] tabular-nums"
    >
      {prefix}
      {display}
      {suffix}
    </div>
  );
}

const rabatBrands = [
  { title: siDacia.title, path: siDacia.path, size: 'w-5 h-5' },
  { title: siRenault.title, path: siRenault.path, size: 'w-5 h-5' },
  { title: siPeugeot.title, path: siPeugeot.path, size: 'w-5 h-5' },
  { title: siCitroen.title, path: siCitroen.path, size: 'w-5 h-5' },
  { title: siVolkswagen.title, path: siVolkswagen.path, size: 'w-5 h-5' },
  { title: siHyundai.title, path: siHyundai.path, size: 'w-6 h-5' },
  { title: siKia.title, path: siKia.path, size: 'w-6 h-5' },
  { title: siToyota.title, path: siToyota.path, size: 'w-6 h-5' },
  { title: siFiat.title, path: siFiat.path, size: 'w-5 h-5' },
  { title: siFord.title, path: siFord.path, size: 'w-6 h-5' },
  { title: siOpel.title, path: siOpel.path, size: 'w-5 h-5' },
  { title: siSeat.title, path: siSeat.path, size: 'w-5 h-5' },
  { title: siSkoda.title, path: siSkoda.path, size: 'w-5 h-5' },
  { title: siNissan.title, path: siNissan.path, size: 'w-5 h-5' },
  { title: siSuzuki.title, path: siSuzuki.path, size: 'w-5 h-5' },
  { title: siBmw.title, path: siBmw.path, size: 'w-5 h-5' },
  { title: siAudi.title, path: siAudi.path, size: 'w-7 h-5' },
  { title: siVolvo.title, path: siVolvo.path, size: 'w-5 h-5' },
  { title: siPorsche.title, path: siPorsche.path, size: 'w-5 h-5' },
  { title: siJeep.title, path: siJeep.path, size: 'w-6 h-5' },
  { title: siMini.title, path: siMini.path, size: 'w-7 h-5' },
];

function BrandTile({
  title,
  path,
  size,
}: {
  title: string;
  path: string;
  size: string;
}) {
  return (
    <div
      title={title}
      className="w-10 h-10 rounded-xl bg-white border border-[#001A50]/[0.06] shadow-[0_2px_8px_rgba(0,26,80,0.04)] flex items-center justify-center text-[#001A50]/75 hover:text-[#001A50] hover:border-[#001A50]/20 transition-colors shrink-0"
    >
      <svg
        viewBox="0 0 24 24"
        className={`${size} fill-current`}
        aria-label={title}
        role="img"
      >
        <path d={path} />
      </svg>
    </div>
  );
}

export function MetricsAndBrands() {
  return (
    <section className="border-y border-[#001A50]/[0.07] bg-[#F4F6FA] py-7 sm:py-8 px-5 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7">
        {/* Left: 3 Rabat-Focused KPIs with Vertical Dividers */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-6 sm:gap-8 shrink-0">
          {kpis.map((item, idx) => (
            <Fragment key={item.label}>
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block h-10 w-px bg-[#001A50]/10 shrink-0"
                />
              )}
              <motion.div
                initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <AnimatedMetricValue
                  start={item.start}
                  target={item.target}
                  prefix={item.prefix}
                  suffix={item.suffix}
                />
                <div className="mt-1.5 flex items-center gap-1.5 text-[12px] sm:text-[12.5px] font-medium text-[#5E6472]">
                  {item.live && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                    />
                  )}
                  <span>{item.label}</span>
                </div>
              </motion.div>
            </Fragment>
          ))}
        </div>

        {/* Right: Animated Infinite Marquee of All Rabat Car Makes + Action Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full lg:flex-1 lg:min-w-0 justify-between lg:justify-end">
          {/* Infinite Marquee Track with Soft Edge Fades */}
          <div className="relative w-full sm:flex-1 lg:max-w-[420px] xl:max-w-[460px] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#F4F6FA] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#F4F6FA] to-transparent z-10"
            />
            <div className="animate-motus-marquee flex items-center gap-2.5 py-1">
              {rabatBrands.map((brand) => (
                <BrandTile
                  key={`a-${brand.title}`}
                  title={brand.title}
                  path={brand.path}
                  size={brand.size}
                />
              ))}
              {rabatBrands.map((brand) => (
                <BrandTile
                  key={`b-${brand.title}`}
                  title={brand.title}
                  path={brand.path}
                  size={brand.size}
                />
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:block h-10 w-px bg-[#001A50]/10 shrink-0"
          />

          <div className="flex items-center justify-between sm:justify-start gap-4 w-full sm:w-auto shrink-0">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#001A50] leading-tight">
                <MapPin className="w-3.5 h-3.5 text-[#001A50]/70" />
                <span>All Rabat car makes</span>
              </div>
              <div className="mt-0.5 text-[11.5px] text-[#5E6472]">
                20+ European, Asian &amp; SUV brands
              </div>
            </div>

            <a
              href="#services"
              aria-label="Explore mobile mechanic services in Rabat"
              className="w-11 h-11 rounded-xl bg-[#001A50] text-white inline-flex items-center justify-center hover:bg-[#002875] transition-colors shrink-0 shadow-[0_8px_20px_-6px_rgba(0,26,80,0.35)]"
            >
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
