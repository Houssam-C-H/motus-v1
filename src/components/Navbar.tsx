import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Wrench,
  Clock,
  ShieldCheck,
  HelpCircle,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenBooking: () => void;
}

const navLinks = [
  {
    label: 'Services',
    href: '#services',
    desc: 'Diagnostics, repairs & maintenance',
    icon: Wrench,
  },
  {
    label: 'How It Works',
    href: '#how-it-works',
    desc: 'Four simple steps to the road',
    icon: Clock,
  },
  {
    label: 'Why Motus',
    href: '#promise',
    desc: 'Warranty & upfront MAD pricing',
    icon: ShieldCheck,
  },
  {
    label: 'FAQ',
    href: '#faq',
    desc: 'Common questions answered',
    icon: HelpCircle,
  },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 inset-x-0 z-50"
    >
      {/* Main Header */}
      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-white/85 backdrop-blur-2xl saturate-150 shadow-[0_8px_30px_-12px_rgba(0,26,80,0.08)]'
            : 'bg-transparent lg:pt-6'
        }`}
      >
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 xl:px-0 h-[70px] lg:h-[68px] flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <a
            href="#hero"
            aria-label="Motus Home"
            className="flex items-center shrink-0 focus:outline-none group"
          >
            <img
              src="/assets/motus-logo.png"
              alt="Motus"
              className="h-[20px] sm:h-[24px] w-auto object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </a>

          {/* Center: Apple-Grade Frosted Pill Nav with Spring Sliding Indicator */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className={`hidden lg:flex items-center gap-1 p-[5px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? 'bg-[#F4F6FA]/70 border border-[#001A50]/[0.06] shadow-none'
                : 'bg-white/75 backdrop-blur-2xl saturate-150 border border-[#001A50]/[0.08] shadow-[0_8px_28px_-10px_rgba(0,26,80,0.12)]'
            }`}
          >
            {navLinks.map((link) => {
              const isHovered = hoveredHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={`relative text-[13.5px] font-medium leading-[1.2] tracking-[-0.01em] px-4 py-[8px] rounded-full transition-colors duration-200 ${
                    isHovered ? 'text-[#001A50]' : 'text-[#343935]'
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#001A50]/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Full-Pill CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group btn-primary-motus hidden lg:inline-flex items-center justify-center gap-2.5 h-[44px] rounded-full text-[13.5px] font-medium px-6 cursor-pointer"
            >
              <Calendar className="relative z-10 w-4 h-4 text-white/90 transition-transform duration-300 group-hover:scale-105" />
              <span className="relative z-10">Book a Mechanic</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-[42px] h-[42px] rounded-[8px] bg-[#001A50] text-white cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Rovatus-style Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 top-0 z-50 bg-white flex flex-col justify-between p-5"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-black/[0.06]">
                <img
                  src="/assets/motus-logo.png"
                  alt="Motus"
                  className="h-[22px] w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 rounded-[8px] border border-black/10 flex items-center justify-center text-[#001A50]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 divide-y divide-black/[0.06]">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-[8px] bg-[#F4F6FA] text-[#001A50] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[15px] font-semibold text-[#001A50]">
                            {link.label}
                          </div>
                          <div className="text-[12.5px] text-[#5E6472]">
                            {link.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#5E6472]" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.06]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-primary-motus w-full h-[48px] rounded-full text-[14.5px] font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="relative z-10 w-4 h-4 text-white/90" />
                <span className="relative z-10">Book a Mechanic</span>
              </button>
              <p className="mt-3 text-center text-[12px] text-[#5E6472]">
                +212 6XX XX XX XX · 24/7 Mobile Dispatch
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
