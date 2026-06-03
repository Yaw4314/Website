'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ReservationSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    size: '2',
    occasion: 'Regular',
    requests: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate validation
    if (formData.name && formData.phone.length >= 10 && formData.date && formData.time) {
      setIsSubmitted(true);
    } else {
      alert('Please fill in all required fields correctly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <section className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center text-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-cormorant italic text-6xl md:text-9xl text-gold-primary mb-8">
            Your table is set.
          </h2>
          <p className="body-text mb-12 max-w-md mx-auto">
            Thank you, {formData.name}. We&apos;ve received your reservation for {formData.date} at {formData.time}.
            A confirmation has been sent to {formData.phone}.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="btn bg-gold-primary text-bg-primary px-12 py-5 hover:bg-text-primary"
          >
            BACK TO HOME
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="reserve" className="py-24 bg-bg-primary border-t border-border-subtle">
      <div className="container mx-auto px-6 max-w-[560px]">
        <div className="text-center mb-16">
          <p className="eyebrow mb-6">BOOK YOUR TABLE</p>
          <h2 className="display-headline text-5xl md:text-[64px]">Reserve the view.</h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Full Name *</label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none"
              />
            </div>
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Phone Number *</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 0000000"
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Date *</label>
              <input
                required
                type="date"
                name="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={handleChange}
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none [color-scheme:dark]"
              />
            </div>
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Time *</label>
              <select
                required
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none appearance-none"
              >
                <option value="" disabled>Select Time</option>
                {[...Array(26)].map((_, i) => {
                  const hour = Math.floor(i / 2) + 11;
                  const min = i % 2 === 0 ? '00' : '30';
                  const ampm = hour >= 12 ? (hour === 24 ? 'AM' : 'PM') : 'AM';
                  const displayHour = hour > 12 ? hour - 12 : hour;
                  const timeStr = `${displayHour}:${min} ${ampm}`;
                  return <option key={timeStr} value={timeStr}>{timeStr}</option>;
                })}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Party Size</label>
              <select
                name="size"
                value={formData.size}
                onChange={handleChange}
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none appearance-none"
              >
                {[...Array(30)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} People</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col border-b border-border-subtle pb-2">
              <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Occasion</label>
              <select
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="bg-transparent text-text-primary font-dm-sans focus:outline-none appearance-none"
              >
                <option value="Regular">Regular Dining</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Corporate">Corporate Event</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col border-b border-border-subtle pb-2">
            <label className="text-[10px] text-text-dim uppercase tracking-widest mb-2">Special Requests</label>
            <textarea
              name="requests"
              rows={3}
              value={formData.requests}
              onChange={handleChange}
              placeholder="Any dietary restrictions or decor requests..."
              className="bg-transparent text-text-primary font-dm-sans focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="btn bg-gold-primary text-bg-primary w-full py-5 text-center mt-6 hover:bg-text-primary"
          >
            CONFIRM RESERVATION →
          </button>
        </form>

        <div className="text-center mt-12">
          <p className="text-text-muted font-dm-sans text-sm">
            Or WhatsApp us: <a href="https://wa.me/923045546666" className="text-gold-primary font-bold">+92 304 5546666</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
