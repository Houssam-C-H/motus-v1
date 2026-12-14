import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

const carHotspots = [
  {
    id: 'engine',
    left: '23%',
    bottom: '52%',
    tag: 'Engine & OBD-II',
    reading: 'From 250 MAD',
    detail: 'Fault scan, coils & cooling',
    floatDuration: 3.4,
  },
  {
    id: 'lights',
    left: '30.5%',
    bottom: '39%',
    tag: '12V · 14.1V OK',
    reading: 'Rescue 200 MAD',
    detail: 'Battery, alternator & lights',
    floatDuration: 4.1,
  },
  {
    id: 'brakes',
    left: '22%',
    bottom: '21%',
    tag: 'Pads 4.2 mm',
    reading: 'From 650 MAD',
    detail: 'Rotors, calipers & tire check',
    floatDuration: 3.7,
  },
  {
    id: 'body',
    left: '11%',
    bottom: '50%',
    tag: 'Pre-Purchase Check',
    reading: 'From 450 MAD',
    detail: '120-point inspection & report',
    floatDuration: 3.9,
  },
];

const HERO_IMAGE = encodeURI(
  '/assets/ChatGPT Image Nov 30, 2026, 06_18_35 PM.png'
);
const HERO_BG_IMAGE = encodeURI(
  '/assets/ChatGPT Image Nov 30, 2026, 06_24_05 PM.png'
);

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set(bgRef.current, { opacity: 0, scale: 1.025 });
        gsap.set(sceneRef.current, { opacity: 0, y: 24, scale: 1.015 });
        gsap.set([line1Ref.current, line2Ref.current], {
          opacity: 0,
          yPercent: 105,
          filter: 'blur(8px)',
        });
        gsap.set(actionsRef.current, {
          opacity: 0,
          y: 16,
          scale: 0.96,
        });

        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          delay: 0.06,
        });

        tl.to(bgRef.current, { opacity: 1, scale: 1, duration: 1.25 }, 0)
          .to(sceneRef.current, { opacity: 1, y: 0, scale: 1, duration: 1.15 }, 0.06)
          .to(
            line1Ref.current,
            { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.0 },
            0.12
          )
          .to(
            line2Ref.current,
            { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.0 },
            0.24
          )
          .to(
            actionsRef.current,
            { opacity: 1, y: 0, scale: 1, duration: 0.9 },
            0.38
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full lg:h-[820px] lg:-mt-[92px] flex flex-col justify-between overflow-hidden bg-white"
    >
      {/* Desktop Background Layer: Rabat Oudayas & Bouregreg Bridge */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute inset-x-0 bottom-[14%] z-[0] w-full"
      >
        <img
          src={HERO_BG_IMAGE}
          alt=""
          className="w-full max-w-none h-auto object-cover object-bottom block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #FFFFFF 14%, rgba(255, 255, 255, 0.78) 44%, rgba(255, 255, 255, 0.15) 75%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
      </div>

      {/* Desktop Foreground Scene: Car + Panther Mechanic on Asphalt Road + Interactive Car Hotspots */}
      <div
        ref={sceneRef}
        className="hidden lg:block select-none absolute inset-x-0 bottom-0 z-[15] w-full pointer-events-none"
      >
        <div className="relative w-full">
          <img
            src={HERO_IMAGE}
            alt="Silver sedan with open hood and Motus panther mechanic walking on the road"
            className="w-full max-w-none h-auto object-cover object-bottom block"
          />

          {/* Interactive Animated Diagnostic Boxes on Car Parts */}
          {carHotspots.map((spot) => {
            const isOpen = activeHotspot === spot.id;
            return (
              <div
                key={spot.id}
                style={{ left: spot.left, bottom: spot.bottom }}
                className="pointer-events-auto absolute z-20 -translate-x-1/2 translate-y-1/2"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: spot.floatDuration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative flex items-center gap-2"
                >
                  {/* Pulsing Hotspot Node (opens only on click) */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveHotspot((prev) =>
                        prev === spot.id ? null : spot.id
                      )
                    }
                    aria-label={`${spot.tag} — ${spot.reading}`}
                    aria-expanded={isOpen}
                    className="relative w-7 h-7 rounded-full bg-[#001A50] text-white border-2 border-white shadow-[0_6px_16px_rgba(0,26,80,0.45)] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 shrink-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-sky-400/50 animate-ping"
                    />
                    <Plus
                      className={`relative z-10 w-3.5 h-3.5 stroke-[2.5] transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>

                  {/* Animated Frosted Diagnostic Box (shown only when clicked) */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.button
                        type="button"
                        onClick={onOpenBooking}
                        initial={{ opacity: 0, scale: 0.9, x: -8 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, x: -8 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="text-left rounded-xl bg-[#001A50]/95 hover:bg-[#001A50] backdrop-blur-xl text-white border border-white/20 px-3.5 py-2 shadow-[0_14px_30px_-6px_rgba(0,26,80,0.5)] cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span className="text-[11.5px] font-semibold tracking-tight whitespace-nowrap">
                            {spot.tag}
                          </span>
                        </div>
                        <div className="pt-1 text-[11px] font-semibold text-sky-200 whitespace-nowrap">
                          {spot.reading}
                        </div>
                        <div className="text-[10px] text-white/75 whitespace-nowrap">
                          {spot.detail} · Book →
                        </div>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered Headline & Single Pill CTA */}
      <div className="pointer-events-none relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 lg:pt-[185px] flex flex-col items-center text-center">
        <div className="pointer-events-auto max-w-[620px] flex flex-col items-center gap-6">
          <h1 className="text-[2.35rem] sm:text-[3.1rem] lg:text-[54px] xl:text-[64px] font-semibold tracking-[-0.04em] leading-[1.06] xl:leading-[68px] text-[#001A50]">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref} className="block will-change-transform">
                Expert Mechanic,
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5">
              <span
                ref={line2Ref}
                className="block will-change-transform bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent"
              >
                Wherever You Are.
              </span>
            </span>
          </h1>

          <div
            ref={actionsRef}
            className="flex items-center justify-center"
          >
            <button
              type="button"
              onClick={onOpenBooking}
              className="group btn-primary-motus inline-flex items-center justify-center gap-2.5 h-[54px] rounded-full px-9 text-[16px] font-medium cursor-pointer"
            >
              <span className="relative z-10">Request Help Now</span>
              <ArrowUpRight className="relative z-10 w-[18px] h-[18px] opacity-90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Layered Scene */}
      <div className="relative lg:hidden z-10 mt-6 w-full overflow-hidden">
        <div className="relative w-full">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[16%] w-full h-auto object-cover object-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 bottom-[16%]"
            style={{
              background:
                'linear-gradient(180deg, #FFFFFF 12%, rgba(255, 255, 255, 0.7) 48%, rgba(255, 255, 255, 0) 100%)',
            }}
          />
          <img
            src={HERO_IMAGE}
            alt="Silver sedan with open hood and Motus panther mechanic walking on the road"
            className="relative z-10 w-full h-auto object-contain object-bottom block"
          />
        </div>
      </div>
    </section>
  );
}
