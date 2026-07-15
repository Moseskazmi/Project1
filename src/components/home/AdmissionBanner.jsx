import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../components/common/Icon.jsx';

export default function AdmissionBanner() {
  return (
    <section className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500 p-8 shadow-2xl sm:p-12 lg:p-16"
        >
          <div className="absolute inset-0 bg-grid-light opacity-20" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent-300/20 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-inset ring-white/30 backdrop-blur">
                <Icon.sparkles className="w-4 h-4" />
                Admissions Open 2026-27
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Give Your Child the Brightfield Advantage
              </h2>
              <p className="mt-4 text-lg text-white/85">
                Limited seats available across all grades. Schedule a campus visit
                or start your application online today.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-primary-700 shadow-xl transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Apply Now
                <Icon.arrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/50 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:border-white hover:bg-white/10"
              >
                Book a Campus Tour
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
