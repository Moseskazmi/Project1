import { Link } from 'react-router-dom';
import { academicPrograms } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function AcademicPrograms() {
  return (
    <section className="section bg-white dark:bg-slate-900/40">
      <div className="container-x">
        <SectionTitle
          eyebrow="Academics"
          title="Programs for Every Stage"
          subtitle="A seamless CBSE journey from first steps to graduation — each stage designed with intention."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {academicPrograms.map((prog, i) => (
            <Reveal key={prog.level} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-slate-900 shadow-lg">
                <img
                  src={prog.image}
                  alt={prog.level}
                  loading="lazy"
                  className="h-64 w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-40"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${prog.color} opacity-80 mix-blend-multiply`} />
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    {prog.grades}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold">
                    {prog.level}
                  </h3>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-white/90">
                        <Icon.check className="mt-0.5 w-3.5 h-3.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link to="/academics" className="btn-primary">
              Explore Academics
              <Icon.arrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
