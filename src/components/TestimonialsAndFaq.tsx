import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, X, ArrowRight, BadgeCheck, Quote } from 'lucide-react';

interface TestimonialsAndFaqProps {
  onOpenBooking: () => void;
}

const reviews = [
  {
    quote:
      'My Audi threw a check-engine light in Agdal before a highway trip. A Motus technician arrived in 35 minutes, scanned the fault, and replaced the coil pack on the spot.',
    name: 'Youssef B.',
    initials: 'YB',
    district: 'Agdal, Rabat',
    car: 'Audi A6 · Ignition Coil',
  },
  {
    quote:
      'Clear quote in MAD before they even started, zero towing hassle, and the mechanic left my driveway in Hay Riad spotless. Easily the cleanest car service experience.',
    name: 'Salma E.',
    initials: 'SE',
    district: 'Hay Riad, Rabat',
    car: 'BMW X3 · Brake Pads & Rotors',
  },
  {
    quote:
      'Booked a pre-purchase inspection in Souissi before buying a used car. The digital report and live OBD-II scan saved me from a costly hidden leak.',
    name: 'Karim T.',
    initials: 'KT',
    district: 'Souissi, Rabat',
    car: 'Porsche Macan · Inspection',
  },
];

const faqs = [
  {
    q: 'How fast can a Motus mechanic reach my location?',
    a: 'Most dispatches arrive within 35 to 45 minutes in covered metro zones, or you can schedule an exact 1-hour arrival window at home or work.',
  },
  {
    q: 'Do I need to be next to my car the entire time?',
    a: 'Only briefly at arrival and handoff—or you can share access instructions and receive live photo updates and your digital inspection report.',
  },
  {
    q: 'What types of repairs can be done on-site?',
    a: 'Over 85% of routine maintenance and mechanical issues: diagnostics, batteries, alternators, brakes, oil & filters, belts, ignition, and cooling.',
  },
  {
    q: 'Are parts and labour covered by a warranty?',
    a: 'Yes. Every Motus repair includes a 12-month / 12,000-mile labour warranty and up to 24-month coverage on OEM-grade parts.',
  },
  {
    q: 'How does pricing work?',
    a: 'You receive a clear, itemized upfront quote before any work begins. There are no hidden workshop fees or towing charges.',
  },
];

export function TestimonialsAndFaq({ onOpenBooking }: TestimonialsAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* What drivers say */}
      <section className="py-18 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-[#001A50]/[0.05]">
        <div className="max-w-[1220px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          >
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#001A50]/50">
                Reviews · Rabat Drivers
              </p>
              <h2 className="mt-2.5 text-[1.95rem] sm:text-[2.5rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#001A50]">
                What drivers{' '}
                <span className="bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent">
                  say.
                </span>
              </h2>
            </div>

            <div className="self-start sm:self-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#F4F6FA] border border-[#001A50]/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <div className="flex items-center gap-0.5 text-[#001A50]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#001A50] text-[#001A50]"
                  />
                ))}
              </div>
              <span className="text-[13px] font-semibold text-[#001A50]">
                4.9
              </span>
              <span className="text-[12px] text-[#5E6472]">
                120+ Verified Rabat Visits
              </span>
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((rev, idx) => (
              <motion.article
                key={rev.name}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-[24px] bg-[#F4F6FA] p-7 border border-[#001A50]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:bg-white hover:border-[#001A50]/12 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(0,26,80,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between min-h-[275px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white border border-[#001A50]/[0.07] text-[11px] font-medium text-[#001A50]/75">
                      {rev.district}
                    </span>
                    <Quote className="w-4 h-4 text-[#001A50]/20" />
                  </div>

                  <div className="mt-4 flex items-center gap-0.5 text-[#001A50]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#001A50] text-[#001A50]"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.68] text-[#001A50]/85">
                    “{rev.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#001A50]/[0.06] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#001A50] text-white text-[11.5px] font-semibold flex items-center justify-center shrink-0">
                      {rev.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#001A50]">
                        <span>{rev.name}</span>
                        <BadgeCheck className="w-3.5 h-3.5 text-[#001A50]/60 shrink-0" />
                      </div>
                      <div className="text-[11.5px] text-[#5E6472] truncate">
                        {rev.car}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Questions, answered (Apple 2-col FAQ) */}
      <section
        id="faq"
        className="py-18 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-t border-[#001A50]/[0.05]"
      >
        <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#001A50]/50">
              FAQ
            </p>
            <h2 className="mt-2.5 text-[1.85rem] sm:text-[2.35rem] font-semibold tracking-[-0.03em] leading-[1.12] text-[#001A50]">
              Questions,{' '}
              <span className="bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent">
                answered.
              </span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5E6472] max-w-[360px]">
              Everything you need to know about mobile diagnostics, parts
              warranty, and on-site repairs.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-[#F4F6FA] hover:bg-[#E8ECF4] text-[#001A50] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <span>Book a Mechanic</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[#001A50]/[0.08] border-y border-[#001A50]/[0.08]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-4 sm:py-5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-[15.5px] font-medium text-[#001A50]">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-[8px] shrink-0 flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#001A50] text-white'
                          : 'bg-[#F4F6FA] text-[#001A50]'
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-[13.5px] leading-[1.68] text-[#5E6472]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
