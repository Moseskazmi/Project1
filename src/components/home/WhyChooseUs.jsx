import { whyChooseUs } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionTitle
          eyebrow="Why Brightfield"
          title="Why Parents Choose Us"
          subtitle="Six reasons our community trusts us with their children's most formative years."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const IconCmp = Icon[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group glass-card h-full p-6 transition-all hover:-translate-y-1.5 hover:shadow-2xl">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg shadow-primary-600/25 transition-transform group-hover:scale-110 group-hover:rotate-3">
                    {IconCmp && <IconCmp className="w-7 h-7" />}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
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
