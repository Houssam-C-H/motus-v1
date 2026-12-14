import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MapPin,
  Wrench,
  CheckCircle2,
  Navigation,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Camera,
} from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenBooking: () => void;
}

const steps = [
  {
    number: '01',
    title: 'Share location & issue',
    description:
      'Pick your service, describe the symptom or snap a photo, and pin your Rabat neighborhood in 30 seconds.',
    badge: 'Online · 24/7',
    metric: '30s',
    metricLabel: 'Average booking time',
    highlight: 'Agdal · Hay Riad · Souissi · Hassan',
    icon: MapPin,
    visualTitle: 'Pinpoint your car anywhere in Rabat',
    visualSubtitle: 'Add a quick photo of the dashboard or tire so we bring exact parts.',
    VisualIcon: Camera,
  },
  {
    number: '02',
    title: 'Confirm upfront dispatch',
    description:
      'Your travel & diagnosis fee is confirmed before we send a certified mobile mechanic straight to your car.',
    badge: 'Avg. < 45 min',
    metric: '< 45m',
    metricLabel: 'Rabat arrival window',
    highlight: 'Dispatch fee locked upfront',
    icon: Navigation,
    visualTitle: 'Nearest Rabat mechanic routed live',
    visualSubtitle: 'Fully stocked mobile unit with OBD-II, booster, and torque tools.',
    VisualIcon: Clock,
  },
  {
    number: '03',
    title: 'On-site check & quote',
    description:
      'We inspect the fault on the spot and show you an itemized parts & repair quote for your approval first.',
    badge: 'Zero surprises',
    metric: '100%',
    metricLabel: 'Approved before repair',
    highlight: 'Clear split: dispatch vs. repair',
    icon: Wrench,
    visualTitle: 'Diagnosed right in your driveway',
    visualSubtitle: 'Approve only the work you want—or coordinate a workshop bay if needed.',
    VisualIcon: Wrench,
  },
  {
    number: '04',
    title: 'Drive with clarity',
    description:
      'Clean repair completed on-site with a digital summary and 12-month labour warranty.',
    badge: '12 mo warranty',
    metric: '12 mo',
    metricLabel: 'Motus service warranty',
    highlight: 'Digital report & invoice',
    icon: CheckCircle2,
    visualTitle: 'Back on the road with confidence',
    visualSubtitle: 'Backed by 12-month labour & up to 24-month OEM parts coverage.',
    VisualIcon: ShieldCheck,
  },
];

export function HowItWorksSection({ onOpenBooking }: HowItWorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex];
  const VisualIcon = current.VisualIcon;

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-white border-t border-[#001A50]/[0.05]"
    >
      <div className="max-w-[1220px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#001A50]/50">
              How It Works · Rabat
            </p>
            <h2 className="mt-2.5 text-[1.95rem] sm:text-[2.5rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#001A50]">
              Four steps{' '}
              <span className="bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent">
                back to the road.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="group btn-primary-motus self-start sm:self-auto inline-flex items-center justify-center gap-2 h-[46px] px-6 rounded-full text-[13.5px] font-medium cursor-pointer"
          >
            <span className="relative z-10">Request a Mechanic</span>
            <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>

        {/* Apple Interactive 2-Column Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Interactive Expanding Step List */}
          <div className="lg:col-span-6 space-y-3">
            {steps.map((step, idx) => {
              const isActive = activeIndex === idx;
              const Icon = step.icon;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-[22px] p-5 sm:p-6 transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? 'bg-[#F4F6FA] border-[#001A50]/15 shadow-[0_12px_30px_-14px_rgba(0,26,80,0.12)]'
                      : 'bg-white border-[#001A50]/[0.06] hover:bg-[#F9FAFC] hover:border-[#001A50]/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                          isActive
                            ? 'bg-[#001A50] text-white'
                            : 'bg-[#F4F6FA] text-[#001A50]'
                        }`}
                      >
                        <Icon className="w-[18px] h-[18px] stroke-[1.9]" />
                      </div>
                      <div>
                        <span className="block font-mono text-[11px] font-semibold text-[#5E6472]">
                          STEP {step.number}
                        </span>
                        <h3 className="text-[1.08rem] font-semibold tracking-[-0.015em] text-[#001A50]">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${
                        isActive
                          ? 'bg-white text-[#001A50] border border-[#001A50]/10'
                          : 'text-[#5E6472]'
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pl-[54px] text-[13.5px] leading-[1.65] text-[#5E6472]">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right: Sleek Dark Navy Apple Showcase Panel */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#0A2B6E] via-[#001A50] to-[#001033] p-8 sm:p-10 text-white shadow-[0_32px_64px_-20px_rgba(0,26,80,0.45)] min-h-[420px] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-28 w-72 h-72 rounded-full bg-white/[0.07] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-blue-400/[0.08] blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col justify-between h-full gap-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/15 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90">
                      Step {current.number} of 04
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-white/12 border border-white/15 flex items-center justify-center text-white">
                      <VisualIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <div className="text-[3.25rem] sm:text-[4rem] font-semibold tracking-[-0.04em] leading-none text-white">
                      {current.metric}
                    </div>
                    <div className="mt-2 text-[13px] font-medium text-white/65 uppercase tracking-[0.12em]">
                      {current.metricLabel}
                    </div>

                    <h3 className="mt-7 text-[1.45rem] sm:text-[1.65rem] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                      {current.visualTitle}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-white/75 max-w-[440px]">
                      {current.visualSubtitle}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-white/85">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>{current.highlight}</span>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="h-[42px] px-5 rounded-full bg-white text-[#001A50] hover:bg-[#F4F6FA] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                    >
                      <span>Book now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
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
