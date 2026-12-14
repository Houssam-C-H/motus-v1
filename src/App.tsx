import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MetricsAndBrands } from './components/MetricsAndBrands';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { GuaranteesSection } from './components/GuaranteesSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-white text-[#001A50]"
      >
        {/* Subtle Apple-Style Top Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#001A50] via-[#1D4694] to-[#526D9E] origin-left z-[60] pointer-events-none"
        />

        <Navbar onOpenBooking={() => setBookingOpen(true)} />
        <main>
          <HeroSection onOpenBooking={() => setBookingOpen(true)} />
          <MetricsAndBrands />
          <ServicesSection onOpenBooking={() => setBookingOpen(true)} />
          <HowItWorksSection onOpenBooking={() => setBookingOpen(true)} />
          <GuaranteesSection />
          <TestimonialsAndFaq onOpenBooking={() => setBookingOpen(true)} />
        </main>
        <Footer onOpenBooking={() => setBookingOpen(true)} />
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
        />
      </motion.div>
    </MotionConfig>
  );
}

export default App;
