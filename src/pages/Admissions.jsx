import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import FAQAccordion from '../components/common/FAQAccordion.jsx';
import Icon from '../components/common/Icon.jsx';
import { admissionsSteps, admissionFees, faqs } from '../data/content.js';

export default function Admissions() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions"
        title="Admissions 2026-27"
        subtitle="Your child's journey to Brightfield begins here. A simple, transparent process — we're with you at every step."
      />

      {/* Steps */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="How to Apply" title="Admission Process" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {admissionsSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div className="relative h-full glass-card p-6">
                  <span className="font-display text-5xl font-extrabold text-primary-100 dark:text-primary-900/60">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
                  {i < admissionsSteps.length - 1 && (
                    <Icon.chevronRight className="absolute -right-4 top-1/2 hidden h-8 w-8 -translate-y-1/2 text-primary-300 dark:text-primary-800 lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="Fee Structure" title="Transparent Fee Details" subtitle="All figures in INR. Sibling and merit concessions available." />
          <Reveal>
            <div className="overflow-hidden rounded-3xl ring-1 ring-slate-200 dark:ring-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-primary-600 text-white">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Grade Level</th>
                    <th className="px-5 py-4 font-semibold">Admission Fee</th>
                    <th className="px-5 py-4 font-semibold">Tuition Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {admissionFees.map((row) => (
                    <tr key={row.stream} className="bg-white dark:bg-slate-900/50">
                      <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">{row.stream}</td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{row.admission}</td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{row.tuition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
              * Fees are indicative and subject to annual revision. One-time admission fee is payable at the time of enrolment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Eligibility & documents */}
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card h-full p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white">
                <Icon.users className="w-6 h-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">Eligibility Criteria</h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-primary-600 shrink-0" /> Nursery: 3 years as on 31st March</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-primary-600 shrink-0" /> LKG: 4 years, UKG: 5 years</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-primary-600 shrink-0" /> Grade 1 onwards: age scales accordingly</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-primary-600 shrink-0" /> Transfer students: valid TC from previous school</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-card h-full p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500 text-white">
                <Icon.book className="w-6 h-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">Documents Required</h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-accent-600 shrink-0" /> Birth certificate (original + copy)</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-accent-600 shrink-0" /> Previous report card & TC (if applicable)</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-accent-600 shrink-0" /> Aadhaar card of student & parents</li>
                <li className="flex items-start gap-3"><Icon.check className="mt-0.5 w-4 h-4 text-accent-600 shrink-0" /> Two passport-size photographs</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x max-w-3xl">
          <SectionTitle eyebrow="Questions" title="Admission FAQs" />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Ready to Apply?</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">Our admissions team is here to help.</p>
            <Link to="/contact" className="btn-primary mt-6">Contact Admissions <Icon.arrowRight className="w-4 h-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
