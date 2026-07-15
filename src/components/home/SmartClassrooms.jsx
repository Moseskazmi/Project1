import { smartClassrooms } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function SmartClassrooms() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Visual */}
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-2xl" />
            <img
              src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Smart classroom"
              className="rounded-3xl object-cover shadow-2xl"
            />
            {/* Floating stat cards */}
            <div className="absolute -left-4 top-8 glass-card animate-float p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
                  <Icon.bulb className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-slate-900 dark:text-white">AR/VR</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Immersive learning</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 bottom-8 glass-card animate-float p-4 [animation-delay:1.5s]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
                  <Icon.rocket className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-slate-900 dark:text-white">1:1</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Device programme</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <span className="badge-accent">Technology-Enabled</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Smart Classrooms for the Digital Generation
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              Every classroom at Brightfield is a connected learning hub. We blend
              proven pedagogy with thoughtful technology so concepts come alive and
              every child learns at their own pace.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {smartClassrooms.map((item, i) => (
              <Reveal key={item} delay={0.2 + i * 0.05}>
                <div className="flex items-start gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-3.5 ring-1 ring-slate-100 dark:ring-slate-800">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Icon.check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
