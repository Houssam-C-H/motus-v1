import { motion } from 'framer-motion';
import { Phone, ArrowUpRight } from 'lucide-react';
import { businessPhone } from '../booking';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#001A50] text-white overflow-hidden">
      {/* Dark Pre-Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1220px] mx-auto px-5 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-14 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
      >
        <div className="max-w-[520px]">
          <h2 className="text-[1.85rem] sm:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.14]">
            Ready when your car is.
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-white/70">
            Certified mobile mechanics dispatched to your home, office, or
            roadside across Rabat—with upfront pricing and a 12-month warranty.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="h-[46px] px-6 rounded-full bg-white text-[#001A50] hover:bg-[#F4F6FA] text-[14px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Request Help Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {businessPhone && <a
            href={`tel:+${businessPhone}`}
            className="h-[46px] px-5 rounded-full border border-white/20 hover:border-white/40 text-white text-[14px] font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4 opacity-80" />
            <span>+{businessPhone}</span>
          </a>}
        </div>
      </motion.div>

      {/* Multi-Column Footer */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1220px] mx-auto px-5 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-4">
          <div className="inline-flex items-center bg-white px-3 py-1.5 rounded-[8px]">
            <img
              src="/assets/motus-logo.png"
              alt="Motus"
              className="h-[18px] w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-[13.5px] leading-[1.65] text-white/65 max-w-[280px]">
            On-demand mobile automotive engineering in Rabat. Expert diagnostics,
            maintenance, and repairs delivered directly to your vehicle.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
            <li>
              <a href="#hero" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a
                href="#how-it-works"
                className="hover:text-white transition-colors"
              >
                How It Works
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
            <li>Roadside Rescue</li>
            <li>OBD-II Diagnostics</li>
            <li>Oil, Filters &amp; Brakes</li>
            <li>Pre-Purchase Inspection</li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45">
            Dispatch (Rabat)
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
            <li>Agdal · Hay Riad · Hassan · Souissi</li>
            <li>hello@motus.ma</li>
            {businessPhone && <li>+{businessPhone}</li>}
          </ul>
        </div>
      </motion.div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 py-6 px-5 sm:px-6 lg:px-8">
        <div className="max-w-[1220px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/50">
          <span>© {new Date().getFullYear()} Motus. All rights reserved.</span>
          <span>Expert Mechanic, Wherever You Are.</span>
        </div>
      </div>
    </footer>
  );
}
