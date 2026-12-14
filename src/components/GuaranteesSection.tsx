import { motion } from 'framer-motion';
import { ShieldCheck, Wrench, ReceiptText } from 'lucide-react';

const guarantees = [
  {
    num: '01',
    icon: ReceiptText,
    title: 'Transparent upfront pricing',
    desc: 'Dispatch fee confirmed before we roll; parts and repair labor are quoted and approved on-site after diagnosis.',
  },
  {
    num: '02',
    icon: Wrench,
    title: 'OEM-grade parts & tools',
    desc: 'Every mobile unit carries dealer-level OBD-II diagnostics, torque wrenches, jack stands, and genuine parts.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Zero towing when fixable on-site',
    desc: 'Over 85% of roadside, electrical, brake, and routine maintenance issues are solved right where you parked in Rabat.',
  },
];

const stats = [
  { value: '12 mo', label: 'Labour Warranty' },
  { value: '24 mo', label: 'OEM Parts Warranty' },
  { value: '4.9/5', label: '120+ Rabat Reviews' },
  { value: '< 45m', label: 'Avg. Dispatch Arrival' },
];

export function GuaranteesSection() {
  return (
    <section
      id="promise"
      className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-[#F4F6FA] border-t border-[#001A50]/[0.05]"
    >
      <div className="max-w-[1220px] mx-auto">
        {/* Centered Apple-Style Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[680px] mx-auto"
        >
          <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#001A50]/50">
            Why Motus
          </p>
          <h2 className="mt-2.5 text-[2.1rem] sm:text-[2.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#001A50]">
            The boring parts,{' '}
            <span className="bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] bg-clip-text text-transparent">
              handled.
            </span>
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#5E6472]">
            Certified mobile mechanics across Rabat equipped for precision
            diagnostics, clean driveway maintenance, and honest quotes.
          </p>
        </motion.div>

        {/* Row 1: Asymmetric Apple Gallery Showcase (2 Large Unobstructed Photos) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Large Left Photo: Engine Repair */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 group relative rounded-[28px] overflow-hidden min-h-[320px] sm:min-h-[400px] bg-[#001A50] shadow-[0_24px_56px_-18px_rgba(0,26,80,0.22)]"
          >
            <img
              src="/assets/motus-working-engine.jpg"
              alt="Motus panther mechanic repairing a silver sedan engine bay in Rabat"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#001A50]/85 via-[#001A50]/35 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-xl border border-white/25 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white">
                Engine &amp; Torque Care
              </span>
              <h3 className="mt-2 text-[1.2rem] sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-white drop-shadow-sm">
                Precision mechanical work at your doorstep.
              </h3>
            </div>
          </motion.div>

          {/* Right Photo: OBD-II & Brake Inspection */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 group relative rounded-[28px] overflow-hidden min-h-[320px] sm:min-h-[400px] bg-[#001A50] shadow-[0_24px_56px_-18px_rgba(0,26,80,0.22)]"
          >
            <img
              src="/assets/motus-working-diagnostics.jpg"
              alt="Motus panther mechanic performing OBD-II and brake inspection in Rabat"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#001A50]/85 via-[#001A50]/35 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-xl border border-white/25 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-white">
                OBD-II &amp; Brakes
              </span>
              <h3 className="mt-2 text-[1.2rem] sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-white drop-shadow-sm">
                Live telemetry &amp; brake checks.
              </h3>
            </div>
          </motion.div>
        </div>

        {/* Row 2: 3 Apple Bento Guarantee Cards */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[24px] bg-white p-7 border border-[#001A50]/[0.06] shadow-[0_12px_32px_-16px_rgba(0,26,80,0.08)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(0,26,80,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F6FA] text-[#001A50] flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px] stroke-[1.9]" />
                  </div>
                  <span className="font-mono text-[12px] font-semibold text-[#001A50]/35">
                    {item.num}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.08rem] font-semibold tracking-[-0.015em] text-[#001A50]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#5E6472]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Row 3: Unified Apple Trust Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-[24px] bg-white px-6 py-6 sm:px-10 sm:py-7 border border-[#001A50]/[0.06] shadow-[0_12px_32px_-16px_rgba(0,26,80,0.08)] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#001A50]/[0.08]"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx > 0 ? 'lg:pl-8' : ''}
            >
              <div className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] leading-none text-[#001A50]">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[12.5px] font-medium text-[#5E6472]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
