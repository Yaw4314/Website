'use client';

import React, { useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { menuCategories, MenuCategory } from '@/lib/menuData';
import { ChevronRight } from 'lucide-react';

const IMAGE_WIDTH = 380;
const IMAGE_HEIGHT = 480;

const HoverMenuSection = () => {
  const [hoveredCategory, setHoveredCategory] = useState<MenuCategory | null>(null);
  const [cursorDirection, setCursorDirection] = useState(0);
  const lastMouseY = useRef(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 250, damping: 28, mass: 0.8 };
  const imageY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const currentY = e.clientY - rect.top;

    mouseY.set(currentY - IMAGE_HEIGHT / 2);
    mouseX.set(e.clientX - rect.left - IMAGE_WIDTH / 2);

    if (currentY > lastMouseY.current) {
      setCursorDirection(1);
    } else {
      setCursorDirection(-1);
    }
    lastMouseY.current = currentY;
  };

  return (
    <section id="menu" className="min-h-screen bg-bg-primary py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row">
          {/* Left Column: Menu List */}
          <div
            className="w-full md:w-[55%] z-10"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredCategory(null)}
          >
            <div className="flex flex-col border-t border-border-subtle">
              {menuCategories.map((category) => (
                <div key={category.id} className="group relative">
                  <div
                    onMouseEnter={() => setHoveredCategory(category)}
                    className="flex items-start py-8 md:py-12 border-b border-border-subtle cursor-pointer transition-colors duration-300"
                  >
                    <span className="font-dm-sans text-[10px] text-text-dim mt-2 mr-8">
                      {category.number}
                    </span>
                    <div className="flex-1">
                      <h3 className={`font-cormorant italic text-4xl md:text-[72px] leading-none transition-colors duration-300 ${hoveredCategory?.id === category.id ? 'text-gold-primary' : 'text-text-primary'}`}>
                        {category.name}
                      </h3>

                      {/* Sub-menu preview (Desktop Only) */}
                      <AnimatePresence>
                        {hoveredCategory?.id === category.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden hidden md:block"
                          >
                            <div className="pt-8 pb-4 flex flex-col gap-4">
                              {category.items.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="flex items-baseline justify-between max-w-md">
                                  <span className="font-dm-sans text-sm text-text-primary">{item.name}</span>
                                  <div className="flex-1 border-b border-dotted border-border-subtle mx-4" />
                                  <span className="price">{item.price}</span>
                                </div>
                              ))}
                              {category.count > 3 && (
                                <div className="flex items-center gap-2 text-text-dim font-dm-sans text-[10px] uppercase tracking-widest mt-2">
                                  + {category.count - 3} more items <ChevronRight size={12} />
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="hidden md:flex flex-col items-end">
                      <span className="text-text-dim font-dm-sans text-[10px] uppercase tracking-widest">
                        {category.count} ITEMS
                      </span>
                    </div>
                  </div>

                  {/* Category underline */}
                  <div className="absolute bottom-0 left-0 h-[1px] bg-gold-primary w-0 group-hover:w-full transition-all duration-500 ease-out" />

                  {/* Mobile-only: Simple list */}
                  <div className="md:hidden">
                    <div className="py-4 flex flex-col gap-4 border-b border-border-subtle/50">
                       {category.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex flex-col">
                            <div className="flex justify-between items-baseline">
                               <span className="text-text-primary text-sm font-medium">{item.name}</span>
                               <span className="price text-xs">{item.price}</span>
                            </div>
                            <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{item.desc}</p>
                          </div>
                       ))}
                       <button className="text-gold-primary text-[10px] font-bold tracking-widest uppercase py-2">
                         View Full Category →
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Floating Image Zone (Desktop Only) */}
          <div className="hidden md:block md:w-[45%] relative h-[80vh] pointer-events-none">
            <motion.div
              className="absolute z-20 overflow-hidden"
              style={{
                y: imageY,
                width: IMAGE_WIDTH,
                height: IMAGE_HEIGHT,
                left: '10%',
              }}
              animate={{
                opacity: hoveredCategory ? 1 : 0,
                scale: hoveredCategory ? 1 : 0.92,
                rotate: hoveredCategory ? (cursorDirection > 0 ? 2 : -2) : 0,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {hoveredCategory && (
                <motion.img
                  key={hoveredCategory.id}
                  src={hoveredCategory.image}
                  alt={hoveredCategory.name}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  className="w-full h-full object-cover border-[0.5px] border-[rgba(212,168,67,0.2)]"
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HoverMenuSection;
