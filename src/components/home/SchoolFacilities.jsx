import { Link } from 'react-router-dom';
import { facilities } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function SchoolFacilities() {
  const featured = facilities.slice(0, 6);

  return (
    <section className="section bg-white dark:bg-slate-900/40">
      <div className="container-x">
        <SectionTitle
          eyebrow="Campus & Infrastructure"
          title="World-Class Facilities"
          subtitle="An 8-acre campus purpose-built for learning, play and discovery."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((facility, i) => {
            const IconCmp = Icon[facility.icon];
            return (
              <Reveal key={facility.name} delay={i * 0.08}>
                <div className="group relative h-64 overflow-hidden rounded-3xl shadow-lg">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
                      {IconCmp && <IconCmp className="w-5 h-5" />}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {facility.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/80">
                      {facility.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 text-center">
            <Link to="/facilities" className="btn-outline">
              View All Facilities
              <Icon.arrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
