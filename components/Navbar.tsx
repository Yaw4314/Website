'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'MENU', href: '#menu' },
    { name: 'ABOUT', href: '#about' },
    { name: 'HI-TEA', href: '#hi-tea' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'RESERVE', href: '#reserve' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full h-[64px] z-50 transition-all duration-500 flex items-center justify-between px-6 md:px-12 ${
          isScrolled
            ? 'bg-[rgba(15,14,12,0.92)] backdrop-blur-lg border-b border-border-subtle'
            : 'bg-transparent'
        }`}
      >
        {/* Left: Wordmark */}
        <div className="flex-1">
          <a href="#" className="text-gold-primary font-dm-sans font-extrabold text-[12px] tracking-[0.3em] uppercase">
            KOFFEE NET
          </a>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex flex-1 justify-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-text-primary font-dm-sans text-[10px] uppercase tracking-[0.2em] group"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-gold-primary transition-all duration-350 ease-out-custom group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right: Reserve Button & Mobile Menu Toggle */}
        <div className="flex-1 flex justify-end items-center gap-6">
          <a
            href="#reserve"
            className="hidden md:block bg-gold-primary text-bg-primary font-dm-sans font-bold text-[10px] uppercase tracking-[0.2em] px-[22px] py-[10px] hover:bg-text-primary transition-colors duration-400"
          >
            RESERVE
          </a>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-gold-primary"
            aria-label="Open Menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-bg-primary flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)} className="text-gold-primary">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-text-primary font-cormorant italic text-4xl"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#reserve"
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 bg-gold-primary text-bg-primary font-dm-sans font-bold text-[12px] uppercase tracking-[0.2em] px-[22px] py-[14px] text-center"
              >
                RESERVE A TABLE
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
