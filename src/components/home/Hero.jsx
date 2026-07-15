import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { school, stats } from '../../data/content.js';
import Icon from '../../components/common/Icon.jsx';

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.pexels.com/photos/8617714/pexels-photo-8617714.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="School campus"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-slate-950/90" />
        <div className="absolute inset-0 bg-grid-light opacity-20" />
      </div>
      {/* Floating blobs */}
      <div className="absolute -left-20 top-1/4 -z-10 h-72 w-72 animate-float rounded-full bg-accent-500/30 blur-3xl" />
      <div className="absolute right-10 top-1/3 -z-10 h-80 w-80 animate-float rounded-full bg-primary-400/30 blur-3xl [animation-delay:2s]" />

      <div className="container-x px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 backdrop-blur"
          >
            <Icon.sparkles className="w-4 h-4 text-accent-300" />
            Estd. {school.estd} · {school.affiliation}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Nurturing Minds,
            <br />
            <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-primary-300 bg-clip-text text-transparent">
              Shaping Futures
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-white/80 leading-relaxed"
          >
            A modern CBSE co-educational school where academic rigour meets
            experiential learning, technology and timeless values — preparing
            every child for a world yet to be imagined.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link to="/admissions" className="btn-accent">
              Begin Admission
              <Icon.arrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:border-white hover:bg-white/10"
            >
              Discover Brightfield
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-4 text-center"
              >
                <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-2 w-1 rounded-full bg-white/80"
          />
        </div>
      </motion.div>
    </section>
  );
}
