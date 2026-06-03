'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  const stats = [
    { label: 'Instagram Followers', value: '160K' },
    { label: 'Verified Reviews', value: '504' },
    { label: 'Recommend', value: '88%' },
    { label: 'Opens Daily', value: '11AM' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-bg-surface overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          {/* Left: Text Content */}
          <div className="w-full md:w-[45%]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="eyebrow mb-6">THE VENUE</p>
              <h2 className="display-headline text-5xl md:text-[64px] mb-8">
                Islamabad&apos;s favourite rooftop.
              </h2>
              <p className="body-text mb-12">
                Perched on the rooftop of Union Gold Mall, Koffee Net commands one of the city&apos;s most sought-after views.
                The Margalla Hills to the north. The city grid below. And in between — the food, the coffee,
                and the people who make it all worth it.
              </p>

              <div className="grid grid-cols-2 md:flex md:flex-row gap-8 md:gap-12">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-cormorant italic text-3xl text-gold-primary mb-1">{stat.value}</span>
                    <span className="text-[10px] text-text-dim uppercase tracking-widest">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Image Stack */}
          <div className="w-full md:w-[55%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] md:aspect-[3/4] w-full"
            >
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=80&auto=format&fit=crop"
                alt="Rooftop exterior"
                className="w-full h-full object-cover"
              />

              {/* Offset Image */}
              <motion.div
                initial={{ x: 20, y: 20 }}
                whileInView={{ x: 0, y: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-1/4 -right-8 w-1/2 aspect-[3/4] border-4 border-bg-surface shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80&auto=format&fit=crop"
                  alt="Interior shot"
                  className="w-full h-full object-cover border border-gold-primary"
                />
              </motion.div>

              {/* Year Badge */}
              <div className="absolute bottom-0 left-0 bg-gold-primary px-6 py-4">
                 <span className="font-dm-sans font-extrabold text-bg-primary text-xs tracking-widest uppercase">
                   EST. 2018
                 </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
