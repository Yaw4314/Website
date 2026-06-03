'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1000&q=80', category: 'ROOFTOP', title: 'Margalla Sunset' },
  { url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80', category: 'DESSERTS', title: 'Signature Lava' },
  { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80', category: 'FOOD', title: 'Craft Coffee' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', category: 'EVENTS', title: 'Birthday Setup' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', category: 'FOOD', title: 'Platter Spread' },
  { url: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&q=80', category: 'ROOFTOP', title: 'Evening Glow' },
  { url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&q=80', category: 'DESSERTS', title: 'Pastry Selection' },
];

const GallerySection = () => {
  const [filter, setFilter] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = filter === 'ALL'
    ? galleryImages
    : galleryImages.filter(img => img.category === filter);

  const categories = ['ALL', 'FOOD', 'ROOFTOP', 'EVENTS', 'DESSERTS'];

  return (
    <section id="gallery" className="py-24 bg-bg-primary overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="eyebrow mb-6">THE ATMOSPHERE</p>
          <h2 className="display-headline text-5xl md:text-[56px]">Every angle, a frame.</h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 text-[10px] font-dm-sans font-extrabold tracking-widest border transition-all duration-300 ${
                filter === cat ? 'bg-gold-primary border-gold-primary text-bg-primary' : 'border-border-subtle text-text-muted hover:border-gold-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-12 gap-4 auto-rows-[300px]">
          {filteredImages.map((img, idx) => {
            let colSpan = 'col-span-12 md:col-span-4';
            let rowSpan = 'row-span-1';

            if (idx === 0) {
              colSpan = 'col-span-12 md:col-span-7';
              rowSpan = 'row-span-2';
            } else if (idx === 1 || idx === 2) {
              colSpan = 'col-span-12 md:col-span-5';
            }

            return (
              <motion.div
                layout
                key={img.url}
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className={`${colSpan} ${rowSpan} relative group cursor-pointer overflow-hidden`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gold-primary/0 group-hover:bg-gold-primary/20 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <div className="text-center">
                      <p className="text-[10px] text-text-primary tracking-widest uppercase mb-2">{img.category}</p>
                      <h4 className="font-cormorant italic text-2xl text-text-primary">{img.title}</h4>
                   </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg-primary/95 flex items-center justify-center p-4 md:p-12"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-8 right-8 text-text-primary hover:text-gold-primary transition-colors"
            >
              <X size={40} />
            </button>

            <button
              onClick={() => setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length)}
              className="absolute left-4 md:left-8 text-gold-primary hover:scale-110 transition-transform"
            >
              <ChevronLeft size={48} />
            </button>

            <motion.img
              key={filteredImages[lightboxIndex].url}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={filteredImages[lightboxIndex].url}
              alt="Gallery Preview"
              className="max-w-full max-h-full object-contain shadow-2xl"
            />

            <button
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredImages.length)}
              className="absolute right-4 md:right-8 text-gold-primary hover:scale-110 transition-transform"
            >
              <ChevronRight size={48} />
            </button>

            <div className="absolute bottom-12 text-center">
              <p className="text-gold-primary font-dm-sans text-[10px] tracking-widest uppercase mb-2">
                {filteredImages[lightboxIndex].category}
              </p>
              <h3 className="font-cormorant italic text-3xl text-text-primary">
                {filteredImages[lightboxIndex].title}
              </h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
