import PageHeader from '../components/common/PageHeader.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { faculty, principalMessage } from '../data/content.js';

export default function Faculty() {
  return (
    <>
      <PageHeader
        eyebrow="Our People"
        title="Faculty & Staff"
        subtitle="Passionate educators who go beyond teaching — they mentor, inspire and care for every child."
      />

      {/* Principal feature */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="glass-card grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-3">
              <div className="relative mx-auto max-w-xs">
                <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-2xl" />
                <img src={principalMessage.image} alt={principalMessage.name} className="w-full rounded-2xl object-cover shadow-xl" />
              </div>
              <div className="lg:col-span-2">
                <span className="badge-accent">Leadership</span>
                <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white">{principalMessage.name}</h2>
                <p className="text-primary-600 dark:text-primary-400 font-semibold">{principalMessage.title}</p>
                <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">{principalMessage.message}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Faculty grid */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <div className="group glass-card overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 dark:bg-slate-900/90 px-3 py-1 text-xs font-semibold text-primary-600 dark:text-primary-400 backdrop-blur">
                      {member.exp}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
                    <p className="text-sm font-semibold text-accent-600 dark:text-accent-400">{member.role}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{member.subject}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join us */}
      <section className="section">
        <div className="container-x text-center">
          <Reveal>
            <span className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg">
              <Icon.users className="w-7 h-7" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold text-slate-900 dark:text-white">Join Our Team</h2>
            <p className="mt-3 max-w-xl mx-auto text-slate-600 dark:text-slate-400">
              We're always looking for passionate educators. Send your CV to careers@brightfieldschool.edu.in
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
