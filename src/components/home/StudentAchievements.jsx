import { achievements } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function StudentAchievements() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionTitle
          eyebrow="Pride of Brightfield"
          title="Student Achievements"
          subtitle="Where hard work meets opportunity, our students shine on every stage."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => {
            const IconCmp = Icon[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/60 dark:to-slate-900/60 p-6 ring-1 ring-slate-200/60 dark:ring-slate-800 transition-all hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 transition-transform group-hover:scale-150" />
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg shadow-primary-600/25">
                      {IconCmp && <IconCmp className="w-6 h-6" />}
                    </span>
                    <span className="rounded-full bg-primary-50 dark:bg-primary-950/50 px-3 py-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="relative mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
