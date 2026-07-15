import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { academicPrograms, smartClassrooms } from '../data/content.js';

export default function Academics() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Academic Programs"
        subtitle="A rigorous, future-ready CBSE curriculum from Nursery to Grade 12, designed to make learning meaningful and joyful."
      />

      {/* Programs detail */}
      <section className="section">
        <div className="container-x flex flex-col gap-16">
          {academicPrograms.map((prog, i) => (
            <Reveal key={prog.level}>
              <div className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img src={prog.image} alt={prog.level} className="h-72 w-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${prog.color} opacity-60 mix-blend-multiply`} />
                </div>
                <div>
                  <span className="badge">{prog.grades}</span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white">{prog.level}</h2>
                  <ul className="mt-6 flex flex-col gap-3">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                          <Icon.check className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-slate-700 dark:text-slate-300">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Streams for senior secondary */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="Grade 11-12" title="Streams We Offer" subtitle="Three specialised streams with expert faculty and dedicated labs." />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: 'Science', subjects: 'Physics, Chemistry, Mathematics, Biology, Computer Science', icon: 'lab' },
              { name: 'Commerce', subjects: 'Accountancy, Business Studies, Economics, Mathematics', icon: 'academic' },
              { name: 'Humanities', subjects: 'History, Political Science, Geography, Psychology, English', icon: 'book' },
            ].map((stream, i) => {
              const IconCmp = Icon[stream.icon];
              return (
                <Reveal key={stream.name} delay={i * 0.1}>
                  <div className="glass-card h-full p-8 text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg">
                      {IconCmp && <IconCmp className="w-8 h-8" />}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">{stream.name}</h3>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{stream.subjects}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart classrooms */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="Technology" title="Smart Classrooms" subtitle="Learning powered by thoughtful technology." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {smartClassrooms.map((item, i) => (
              <Reveal key={item} delay={i * 0.06}>
                <div className="flex items-start gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-5 ring-1 ring-slate-100 dark:ring-slate-800">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Icon.check className="w-4 h-4" />
                  </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
