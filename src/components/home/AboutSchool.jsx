import { Link } from 'react-router-dom';
import { aboutSchool } from '../../data/content.js';
import Icon from '../../components/common/Icon.jsx';
import Reveal from '../../components/common/Reveal.jsx';

export default function AboutSchool() {
  return (
    <section className="section bg-white dark:bg-slate-900/40">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Image collage */}
        <Reveal>
          <div className="relative">
            <div className="absolute -left-4 -top-4 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-900/40 dark:to-accent-900/40" />
            <img
              src={aboutSchool.image}
              alt="Brightfield campus"
              className="rounded-3xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-4 glass-card hidden w-44 p-4 sm:block">
              <p className="font-display text-3xl font-extrabold text-primary-600 dark:text-primary-400">
                25+
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Years shaping young minds
              </p>
            </div>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <span className="badge">About Our School</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {aboutSchool.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              {aboutSchool.body}
            </p>
          </Reveal>

          <div className="mt-8 flex flex-col gap-4">
            {aboutSchool.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.2 + i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 ring-1 ring-slate-100 dark:ring-slate-800">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white">
                    <Icon.check className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.45}>
            <Link to="/about" className="btn-outline mt-8">
              Read Our Full Story
              <Icon.arrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
