import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { aboutSchool, whyChooseUs, stats, principalMessage } from '../data/content.js';

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="About Brightfield"
        subtitle="A legacy of learning, a future of possibilities — discover the story, values and people behind our school."
      />

      {/* Story */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src={aboutSchool.image}
              alt="Brightfield campus"
              className="rounded-3xl object-cover shadow-2xl"
            />
          </Reveal>
          <div>
            <Reveal><span className="badge">Our Story</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                {aboutSchool.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                {aboutSchool.body}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                What began as a small institution with a big dream has grown into one
                of the region's most respected CBSE schools. Our alumni study and
                work across the globe, yet carry with them the values instilled on
                this campus — curiosity, compassion and the courage to lead.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="Our Purpose" title="Mission, Vision & Values" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: 'rocket', title: 'Our Mission', desc: 'To provide a nurturing, inclusive and stimulating environment where every child discovers their potential and develops the skills to thrive in a changing world.' },
              { icon: 'bulb', title: 'Our Vision', desc: 'To be a centre of educational excellence that shapes responsible global citizens — intellectually curious, emotionally resilient and socially conscious.' },
              { icon: 'heart', title: 'Our Values', desc: 'Integrity, empathy, excellence and innovation guide everything we do — from classroom interactions to community engagement.' },
            ].map((card, i) => {
              const IconCmp = Icon[card.icon];
              return (
                <Reveal key={card.title} delay={i * 0.1}>
                  <div className="glass-card h-full p-8">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg">
                      {IconCmp && <IconCmp className="w-7 h-7" />}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{card.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="glass-card p-8 text-center">
                  <p className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="Our Strengths" title="What Sets Us Apart" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, i) => {
              const IconCmp = Icon[item.icon];
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="glass-card h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white">
                      {IconCmp && <IconCmp className="w-6 h-6" />}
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

      {/* Principal CTA */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="glass-card grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-3">
              <img src={principalMessage.image} alt={principalMessage.name} className="mx-auto w-full max-w-xs rounded-2xl object-cover shadow-xl" />
              <div className="lg:col-span-2">
                <span className="badge-accent">Leadership</span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  Meet Our Principal
                </h2>
                <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {principalMessage.message}
                </p>
                <p className="mt-4 font-bold text-slate-900 dark:text-white">{principalMessage.name}</p>
                <p className="text-sm text-primary-600 dark:text-primary-400">{principalMessage.title}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Come See For Yourself</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">The best way to know Brightfield is to walk our campus.</p>
            <Link to="/contact" className="btn-primary mt-6">Book a Campus Tour <Icon.arrowRight className="w-4 h-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
