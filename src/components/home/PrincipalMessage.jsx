import { motion } from 'framer-motion';
import { principalMessage } from '../../data/content.js';
import Icon from '../../components/common/Icon.jsx';
import Reveal from '../../components/common/Reveal.jsx';

export default function PrincipalMessage() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="glass-card grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-3 lg:p-12">
          {/* Image */}
          <Reveal className="lg:col-span-1">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-500/30 to-accent-500/30 blur-2xl" />
              <img
                src={principalMessage.image}
                alt={principalMessage.name}
                className="w-full rounded-[1.75rem] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white dark:bg-slate-900 px-5 py-2 shadow-lg ring-1 ring-slate-200 dark:ring-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {principalMessage.name}
                </p>
                <p className="text-xs text-primary-600 dark:text-primary-400">
                  {principalMessage.title}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div className="lg:col-span-2">
            <Reveal>
              <span className="badge-accent">From the Principal's Desk</span>
            </Reveal>
            <Reveal delay={0.1}>
              <Icon.quote className="mt-6 h-10 w-10 text-primary-200 dark:text-primary-900" />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300 sm:text-xl">
                {principalMessage.message}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-px w-12 bg-primary-500" />
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {principalMessage.name}
                </p>
              </div>
              <p className="ml-15 text-sm text-slate-500 dark:text-slate-400" style={{ marginLeft: '3.75rem' }}>
                {principalMessage.title}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
