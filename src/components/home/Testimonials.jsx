import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[index];

  return (
    <section className="section bg-white dark:bg-slate-900/40">
      <div className="container-x">
        <SectionTitle
          eyebrow="Voices of Brightfield"
          title="What Our Community Says"
          subtitle="Parents, alumni and students — the real measure of our impact."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-2xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 sm:p-12"
            >
              <Icon.quote className="h-12 w-12 text-primary-200 dark:text-primary-900" />
              <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-200 sm:text-xl">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-primary-500/30"
                />
                <div>
                  <p className="font-display font-bold text-slate-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-sm text-primary-600 dark:text-primary-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? 'w-8 bg-primary-600'
                    : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-primary-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
