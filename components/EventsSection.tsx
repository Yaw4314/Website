import React from 'react';
import { Cake, Heart, Briefcase, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const EventsSection = () => {
  const features = [
    { icon: <Cake className="text-gold-primary" size={24} />, title: 'Birthday Decor', desc: 'Free customized decor for your special day.' },
    { icon: <Heart className="text-gold-primary" size={24} />, title: 'Anniversary Setup', desc: 'Romantic arrangements with a view.' },
    { icon: <Briefcase className="text-gold-primary" size={24} />, title: 'Corporate Events', desc: 'Professional setting for meetings & dinners.' },
    { icon: <Users className="text-gold-primary" size={24} />, title: 'Group Bookings', desc: 'Perfect for large family gatherings.' },
  ];

  return (
    <section className="py-24 bg-bg-elevated overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-24 items-center">
          {/* Left: Content */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="eyebrow mb-6">CELEBRATIONS</p>
              <h2 className="display-headline text-5xl md:text-[64px] mb-8">Make it memorable.</h2>
              <p className="body-text mb-12">
                Whether it&apos;s a birthday, anniversary, or corporate achievement, Koffee Net provides the perfect backdrop.
                Our team handles everything from complimentary decor to customized menus, ensuring you focus on the moment.
              </p>
              <a href="https://wa.me/923045546666" className="btn bg-gold-primary text-bg-primary px-10 py-5 hover:bg-text-primary">
                ENQUIRE ABOUT EVENTS →
              </a>
            </motion.div>
          </div>

          {/* Right: Feature Grid */}
          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 bg-bg-surface border border-border-subtle"
                >
                  <div className="mb-6">{feature.icon}</div>
                  <h4 className="font-dm-sans font-bold text-xs text-text-primary uppercase tracking-widest mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-text-muted text-sm font-light leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
