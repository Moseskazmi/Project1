import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { school } from '../data/content.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Please enter a message';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactCards = [
    { icon: 'location', title: 'Visit Us', lines: [school.address] },
    { icon: 'phone', title: 'Call Us', lines: [school.phone, school.altPhone] },
    { icon: 'mail', title: 'Email Us', lines: [school.email, school.admissionsEmail] },
    { icon: 'clock', title: 'Office Hours', lines: [school.hours] },
  ];

  const inputClass = (field) =>
    `w-full rounded-2xl border bg-white/80 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
      errors[field] ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'
    }`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Have a question or want to visit? We'd love to hear from you. Reach out and our team will respond within one working day."
      />

      {/* Contact cards */}
      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, i) => {
              const IconCmp = Icon[card.icon];
              return (
                <Reveal key={card.title} delay={i * 0.08}>
                  <div className="glass-card h-full p-6 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg">
                      {IconCmp && <IconCmp className="w-7 h-7" />}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{card.title}</h3>
                    {card.lines.map((line) => (
                      <p key={line} className="mt-1 text-sm text-slate-600 dark:text-slate-400">{line}</p>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <div className="glass-card p-8">
              <SectionTitle eyebrow="Send a Message" title="We're Here to Help" align="left" />
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 py-12 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                      <Icon.check className="w-8 h-8" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Message Sent!</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Thank you for reaching out. Our team will get back to you shortly.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="btn-outline mt-2">
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name *</label>
                        <input name="name" value={form.name} onChange={handleChange} className={inputClass('name')} placeholder="John Doe" />
                        {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email *</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass('email')} placeholder="john@email.com" />
                        {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
                        <input name="phone" value={form.phone} onChange={handleChange} className={inputClass('phone')} placeholder="+91 98XXX XXXXX" />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                        <select name="subject" value={form.subject} onChange={handleChange} className={inputClass('subject')}>
                          <option value="">Select a topic</option>
                          <option>Admission Enquiry</option>
                          <option>Campus Visit</option>
                          <option>General Question</option>
                          <option>Careers</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Message *</label>
                      <textarea name="message" value={form.message} onChange={handleChange} rows="4" className={inputClass('message')} placeholder="How can we help you?" />
                      {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
                    </div>
                    <button type="submit" className="btn-primary mt-2">
                      Send Message
                      <Icon.send className="w-4 h-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.1}>
            <div className="glass-card h-full overflow-hidden p-0">
              <div className="flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800 p-5">
                <Icon.location className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">Find Us on the Map</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{school.address}</p>
                </div>
              </div>
              <div className="relative h-[420px] w-full">
                <iframe
                  title="School location"
                  src={school.mapEmbed}
                  className="absolute inset-0 h-full w-full grayscale-[0.2]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
