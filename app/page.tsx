'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HoverMenuSection from '@/components/HoverMenuSection';
import AboutSection from '@/components/AboutSection';
import HiTeaSection from '@/components/HiTeaSection';
import GallerySection from '@/components/GallerySection';
import EventsSection from '@/components/EventsSection';
import ReservationSection from '@/components/ReservationSection';
import Footer from '@/components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold-primary origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />

      <section id="hero">
        <Hero />
      </section>

      <AboutSection />

      <HoverMenuSection />

      <HiTeaSection />

      <GallerySection />

      <EventsSection />

      <ReservationSection />

      <Footer />
    </main>
  );
}
