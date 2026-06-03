'use client';

import React from 'react';
import { motion } from 'framer-motion';

const HiTeaSection = () => {
  const inclusions = [
    { title: 'Mains & Chinese', items: ['Dragon Chicken', 'Thai Cashew Chicken', 'Egg Fried Rice', 'Chow Mein'] },
    { title: 'BBQ & Savories', items: ['Chicken Seekh Kabab', 'Live Pasta Station', 'Assorted Sandwiches', 'Mini Sliders'] },
    { title: 'Desserts & Drinks', items: ['Chocolate Fountain', 'Fruit Tarts', 'Mini Cheesecakes', 'Bottomless Tea & Mint Margarita'] },
  ];

  return (
    <section id="hi-tea" className="relative min-h-[80vh] flex items-center justify-center py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80&auto=format&fit=crop"
          alt="Hi-Tea Spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(15,14,12,0.85)]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-5xl mx-auto"
        >
          <p className="eyebrow mb-6">DAILY · 3PM TO 6PM</p>
          <h2 className="display-headline text-5xl md:text-[72px] text-text-primary mb-8">
            The buffet that never disappoints.
          </h2>

          <div className="flex flex-col items-center mb-12">
            <span className="font-cormorant italic text-4xl md:text-[48px] text-gold-primary">
              Rs. 1,799 + tax
            </span>
            <span className="font-dm-sans text-xs text-text-muted tracking-widest mt-2">
              PER PERSON
            </span>
          </div>

          <div className="w-full h-[1px] bg-gold-dim mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mb-12">
            {inclusions.map((column, idx) => (
              <div key={idx}>
                <h4 className="font-dm-sans font-bold text-[10px] text-gold-primary uppercase tracking-[0.2em] mb-6">
                  {column.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {column.items.map((item, i) => (
                    <li key={i} className="text-text-muted font-dm-sans font-light text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="w-full h-[1px] bg-gold-dim mb-12" />

          <div className="flex flex-col items-center gap-6">
            <a
              href="#reserve"
              className="btn border border-text-primary text-text-primary px-10 py-5 hover:bg-text-primary hover:text-bg-primary"
            >
              BOOK HI-TEA
            </a>
            <p className="font-dm-sans italic text-sm text-text-muted">
              Free birthday & event decor included
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HiTeaSection;
