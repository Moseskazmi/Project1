import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { facilities } from '../data/content.js';

export default function Facilities() {
  return (
    <>
      <PageHeader
        eyebrow="Facilities"
        title="Campus & Facilities"
        subtitle="An 8-acre campus thoughtfully designed to support every dimension of a child's growth."
      />

      <section className="section">
        <div className="container-x grid gap-8 sm:grid-cols-2">
          {facilities.map((facility, i) => {
            const IconCmp = Icon[facility.icon];
            return (
              <Reveal key={facility.name} delay={(i % 2) * 0.1}>
                <div className="group glass-card overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                    <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 dark:bg-slate-900/90 text-primary-600 dark:text-primary-400 backdrop-blur shadow-lg">
                      {IconCmp && <IconCmp className="w-6 h-6" />}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{facility.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{facility.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Safety highlight */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="Child Safety" title="Safety & Wellbeing First" subtitle="A secure, nurturing environment is the foundation of all learning." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: 'safety', title: 'CCTV Monitored', desc: '360° camera coverage across campus and transport.' },
              { icon: 'medical', title: 'On-Campus Clinic', desc: 'Full-time nurse and visiting paediatrician.' },
              { icon: 'transport', title: 'GPS Transport', desc: 'Live tracking with trained attendants on every bus.' },
              { icon: 'heart', title: 'Counselling Cell', desc: 'Trained counsellors for emotional wellbeing.' },
            ].map((item, i) => {
              const IconCmp = Icon[item.icon];
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="glass-card h-full p-6 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg">
                      {IconCmp && <IconCmp className="w-7 h-7" />}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
