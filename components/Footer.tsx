import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0908] border-t border-[rgba(212,168,67,0.2)] pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-gold-primary font-dm-sans font-extrabold text-2xl tracking-[0.3em] uppercase mb-4">
                KOFFEE NET
              </h2>
              <p className="body-text max-w-xs">
                Islamabad&apos;s premier rooftop destination where modern architecture meets culinary excellence.
              </p>
            </div>
            <div className="flex gap-6">
              {/* Fallback social icons if brand icons are missing in current lucide version */}
              <a href="#" className="text-text-muted hover:text-gold-primary transition-colors">
                <span className="font-dm-sans text-[10px] font-bold tracking-widest">IG</span>
              </a>
              <a href="#" className="text-text-muted hover:text-gold-primary transition-colors">
                <span className="font-dm-sans text-[10px] font-bold tracking-widest">FB</span>
              </a>
              <a href="#" className="text-text-muted hover:text-gold-primary transition-colors">
                <span className="font-dm-sans text-[10px] font-bold tracking-widest">TW</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-8">
            <h4 className="font-dm-sans font-bold text-[10px] text-gold-primary uppercase tracking-[0.2em]">NAVIGATION</h4>
            <div className="grid grid-cols-2 gap-y-4">
              <a href="#menu" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">Menu</a>
              <a href="#about" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">About</a>
              <a href="#gallery" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">Gallery</a>
              <a href="#hi-tea" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">Hi-Tea</a>
              <a href="#reserve" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">Reservations</a>
              <a href="#" className="text-text-muted font-dm-sans text-sm hover:text-text-primary transition-colors">Private Events</a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-8">
            <h4 className="font-dm-sans font-bold text-[10px] text-gold-primary uppercase tracking-[0.2em]">CONTACT</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-gold-primary shrink-0" />
                <p className="text-text-muted font-dm-sans text-sm leading-relaxed">
                  Union Gold Mall, Rooftop, F-7 Markaz, Islamabad, Pakistan
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-gold-primary shrink-0" />
                <p className="text-text-muted font-dm-sans text-sm">+92 304 5546666</p>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={18} className="text-gold-primary shrink-0" />
                <p className="text-text-muted font-dm-sans text-sm">Mon - Sun: 11:00 AM - 12:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-border-subtle pt-12">
          <p className="text-text-dim font-dm-sans text-[10px] tracking-widest uppercase">
            © 2024 KOFFEE NET ISLAMABAD. ALL RIGHTS RESERVED.
          </p>
          <p className="text-text-dim font-dm-sans text-[10px] tracking-widest uppercase italic">
            Obsession is a method.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
