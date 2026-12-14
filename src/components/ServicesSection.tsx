import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  AlertTriangle,
  ReceiptText,
  Check,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

type Category = 'All' | 'Roadside' | 'Diagnostics' | 'Maintenance' | 'Inspection';

const categories: Category[] = [
  'All',
  'Roadside',
  'Diagnostics',
  'Maintenance',
  'Inspection',
];

interface ServiceItem {
  category: Exclude<Category, 'All'>;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  price: string;
  unit: string;
  image: string;
  alt: string;
}

const services: ServiceItem[] = [
  {
    category: 'Roadside',
    eyebrow: 'ROADSIDE RESCUE',
    title: 'No-Start & Battery',
    description: '12V battery, alternator & starter checks on the spot.',
    highlights: [
      'Booster jump-start & terminal cleaning',
      'Battery & alternator load testing',
      '12V replacement & ECU registration',
    ],
    price: '250 MAD',
    unit: '/ dispatch',
    image: '/assets/service-battery.png',
    alt: '12V AGM car battery and portable jump-starter booster',
  },
  {
    category: 'Roadside',
    eyebrow: 'ROADSIDE RESCUE',
    title: 'Tire, Fuel & Lockout',
    description: 'Fast roadside recovery for flat tires, empty tanks & lockouts.',
    highlights: [
      'Air inflation, spare swap or repair kit',
      'Fuel delivery & diesel circuit priming',
      'Authorized lockout & cooling clamp fixes',
    ],
    price: '200 MAD',
    unit: '/ dispatch',
    image: '/assets/service-roadside.png',
    alt: 'Alloy wheel and tire, digital air inflator, and fuel canister',
  },
  {
    category: 'Diagnostics',
    eyebrow: 'SCANS & FAULT FINDING',
    title: 'OBD-II Diagnostics',
    description: 'Dashboard warning lights, fault codes & live telemetry.',
    highlights: [
      'Full OBD-II scan & symptom matching',
      'Starting, charging & misfire checks',
      'Spark plugs & accessible ignition coils',
    ],
    price: '250 MAD',
    unit: '/ scan',
    image: '/assets/service-diagnostics.png',
    alt: 'OBD-II diagnostic tablet, cable, and magnifying glass',
  },
  {
    category: 'Diagnostics',
    eyebrow: 'LIGHT REPAIRS',
    title: 'Electrical & Cooling',
    description: 'Accessible fuses, belts, cooling hoses & wiper systems.',
    highlights: [
      'Fuses, relays, bulbs & visible wiring',
      'Cooling fan, cap, clamp & hose checks',
      'Accessory belt, pulleys & wiper blades',
    ],
    price: '300 MAD',
    unit: '/ visit',
    image: '/assets/service-engine.png',
    alt: 'Twin-cam engine block and mechanic wrenches',
  },
  {
    category: 'Maintenance',
    eyebrow: 'HOME OR OFFICE',
    title: 'Oil, Filters & Fluids',
    description: 'Scheduled servicing on level ground with clean oil recovery.',
    highlights: [
      'Synthetic oil & filter + used-oil collection',
      'Air, cabin & accessible fuel filters',
      'Coolant, brake & washer fluid top-ups',
    ],
    price: '490 MAD',
    unit: '/ service',
    image: '/assets/service-oil.png',
    alt: 'Motor oil bottle, oil filter, and chrome wrench',
  },
  {
    category: 'Maintenance',
    eyebrow: 'PADS, DISCS & TIRES',
    title: 'Brakes & Rotation',
    description: 'Measured wear, torque-spec fitting & safe jack-stand work.',
    highlights: [
      'Pad & disc wear measurement',
      'Caliper, torque-wrench & EPB reset',
      'Tread depth, pressure & tire rotation',
    ],
    price: '650 MAD',
    unit: '/ axle',
    image: '/assets/service-brakes.png',
    alt: 'Drilled brake disc rotor, navy caliper, and wrench',
  },
  {
    category: 'Maintenance',
    eyebrow: 'RENTAL & DELIVERY',
    title: 'Small Fleet Care',
    description: 'Periodic multi-vehicle servicing in one scheduled visit.',
    highlights: [
      'Battery, tires, lights & fluid checks',
      'On-site oil & filter servicing',
      'Reduced downtime for Rabat fleets',
    ],
    price: 'Custom',
    unit: '/ fleet',
    image: '/assets/service-suspension.png',
    alt: 'Suspension and fleet mechanical servicing hardware',
  },
  {
    category: 'Inspection',
    eyebrow: 'BUYER PROTECTION',
    title: 'Pre-Purchase Check',
    description: 'Meet at the seller’s location before buying any used car.',
    highlights: [
      'Engine start, leaks, tires & visible brakes',
      'OBD-II scan & optional short test drive',
      'Written report on urgent & lift-only items',
    ],
    price: '450 MAD',
    unit: '/ check',
    image: '/assets/service-inspection.png',
    alt: 'Pre-purchase inspection tablet, paint gauge, and magnifying glass',
  },
];

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="py-18 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-[1220px] mx-auto">
        {/* Apple-Style Section Header + Segmented Filter Control */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#001A50]/50">
              Services &amp; Pricing
            </p>
            <h2 className="mt-2.5 text-[1.95rem] sm:text-[2.5rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#001A50]">
              Mobile mechanic services{' '}
              <span className="bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent">
                at your location.
              </span>
            </h2>
          </div>

          {/* Single-Row Apple Segmented Control with Sliding Navy Pill */}
          <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-full bg-[#F4F6FA] border border-[#001A50]/[0.06] shadow-[inset_0_1px_2px_rgba(0,26,80,0.04)] self-start lg:self-auto shrink-0">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5E6472] hover:text-[#001A50]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#001A50] shadow-[0_6px_16px_-4px_rgba(0,26,80,0.38)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Apple Bento Service Cards Grid with Smooth Layout Transitions */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service, index) => (
              <motion.article
                layout
                key={service.title}
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-[24px] bg-[#F4F6FA] p-6 border border-[#001A50]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:bg-white hover:border-[#001A50]/12 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(0,26,80,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5E6472]/80">
                    {service.eyebrow}
                  </span>
                  <h3 className="mt-1.5 text-[1.18rem] font-semibold tracking-[-0.02em] text-[#001A50]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#5E6472]">
                    {service.description}
                  </p>
                </div>

                {/* Centered 3D Studio Render with Apple Lift on Hover */}
                <div className="my-5 flex items-center justify-center h-[138px]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="max-h-[134px] w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] group-hover:-translate-y-1"
                  />
                </div>

                {/* Crisp Scope Checklist */}
                <ul className="mb-5 space-y-2 text-[12px] leading-[1.45] text-[#001A50]/80">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 mt-[2px] text-[#001A50]/55 shrink-0 stroke-[2.2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Price + Glossy Action Button */}
                <div className="pt-4 border-t border-[#001A50]/[0.06] flex items-end justify-between">
                  <div>
                    <span className="block text-[11px] font-medium text-[#5E6472]">
                      From
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="text-[1.28rem] font-bold tracking-[-0.025em] text-[#001A50]">
                        {service.price}
                      </span>
                      <span className="text-[11.5px] text-[#5E6472]">
                        {service.unit}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenBooking}
                    aria-label={`Book ${service.title}`}
                    className="btn-primary-motus w-10 h-10 rounded-xl text-white flex items-center justify-center cursor-pointer"
                  >
                    <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Apple-Style Contrast Bento Strip: Pricing Split + Workshop Escalation */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          {/* Left: Deep Motus Navy Card (2-Step Pricing Clarity) */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0A2B6E] via-[#001A50] to-[#001033] p-7 sm:p-8 text-white shadow-[0_24px_50px_-18px_rgba(0,26,80,0.45)] flex flex-col justify-between gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.06] blur-2xl"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90">
                <ReceiptText className="w-3.5 h-3.5" />
                Transparent Pricing
              </span>
              <span className="text-[12px] text-white/60 font-medium">
                Zero surprise fees
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="text-[1.35rem] sm:text-[1.5rem] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                Dispatch &amp; Repair, Clearly Separated.
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/75">
                Book an on-site diagnosis with confidence—even if a workshop
                lift is required afterward.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-4 backdrop-blur-md">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white/60">
                  01 · Before Dispatch
                </span>
                <p className="mt-1 text-[13px] font-medium text-white">
                  Travel &amp; diagnosis fee confirmed upfront.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.08] border border-white/10 p-4 backdrop-blur-md">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white/60">
                  02 · After Inspection
                </span>
                <p className="mt-1 text-[13px] font-medium text-white">
                  Parts &amp; repair quoted only with your approval.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Crisp Light Bento Card (Workshop & Tow Escalation Chips) */}
          <div className="lg:col-span-6 rounded-[26px] bg-[#F4F6FA] p-7 sm:p-8 border border-[#001A50]/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#001A50]/10 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#001A50]">
                <AlertTriangle className="w-3.5 h-3.5" />
                Safety First
              </span>
              <span className="text-[12px] text-[#5E6472] font-medium">
                Towing &amp; Bay Handoff
              </span>
            </div>

            <div>
              <h3 className="text-[1.35rem] sm:text-[1.5rem] font-semibold tracking-[-0.025em] leading-[1.2] text-[#001A50]">
                When We Escalate to a Workshop.
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#5E6472]">
                If a repair requires heavy bay machinery or roadside recovery,
                we coordinate safe towing instead of risking your vehicle:
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'Unsafe roadside stop',
                'Major brake / steering',
                'Fuel leak / overheating',
                'Wheel alignment & balancing',
                'Internal engine / gearbox',
                'A/C refrigerant recharge',
                'EV / Hybrid high-voltage',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#001A50]/[0.07] text-[12px] font-medium text-[#001A50]/85 shadow-[0_2px_6px_rgba(0,26,80,0.03)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
