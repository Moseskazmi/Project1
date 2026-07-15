import { motion } from 'framer-motion';
import Icon from './Icon.jsx';

const categoryColors = {
  Academic: 'bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300',
  Cultural: 'bg-accent-100 text-accent-700 dark:bg-accent-900/50 dark:text-accent-300',
  Sports: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
  National: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300',
};

export default function EventCard({ event, index = 0 }) {
  const cat = categoryColors[event.category] || categoryColors.Academic;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass-card group flex flex-col overflow-hidden"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
        <div className="absolute left-4 top-4 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur shadow-lg">
          <span className="text-2xl font-extrabold leading-none text-primary-600 dark:text-primary-400">
            {event.day}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {event.month}
          </span>
        </div>
        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${cat}`}
        >
          {event.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {event.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {event.desc}
        </p>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Icon.clock className="w-4 h-4" /> {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon.location className="w-4 h-4" /> {event.venue}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
