import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, school } from '../../data/content.js';
import Icon from '../common/Icon.jsx';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-slate-900/5 border-b border-slate-200/60 dark:border-slate-800/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lg shadow-primary-600/30">
            <Icon.graduation className="w-6 h-6" />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span
              className={`font-display text-lg font-extrabold tracking-tight ${
                scrolled ? 'text-slate-900 dark:text-white' : 'text-slate-900 dark:text-white'
              }`}
            >
              Brightfield
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Public School
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    scrolled
                      ? 'text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400'
                      : 'text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400'
                  }`}
                >
                  {link.label}
                  <Icon.chevronDown
                    className={`w-4 h-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[28rem] -translate-x-1/2 pt-3"
                    >
                      <div className="glass-card grid grid-cols-2 gap-2 p-4">
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="group flex flex-col gap-1 rounded-2xl p-3 transition-colors hover:bg-primary-50 dark:hover:bg-primary-950/40"
                          >
                            <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                              {child.label}
                              <Icon.arrowRight className="w-4 h-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {child.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.label}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400'
                        : scrolled
                        ? 'text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400'
                        : 'text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/admissions"
            className="hidden btn-primary !px-5 !py-2.5 text-sm sm:inline-flex"
          >
            Apply Now
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 dark:bg-slate-800/80 ring-1 ring-slate-200 dark:ring-slate-700 text-slate-700 dark:text-slate-200 lg:hidden"
            aria-label="Open menu"
          >
            <Icon.menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white dark:bg-slate-900 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 p-4">
                <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  aria-label="Close menu"
                >
                  <Icon.close className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto p-4">
                {navLinks.map((link) =>
                  link.children ? (
                    <li key={link.label} className="mb-1">
                      <button
                        onClick={() =>
                          setMobileSubOpen(mobileSubOpen === link.label ? null : link.label)
                        }
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-slate-800 dark:text-slate-100"
                      >
                        {link.label}
                        <Icon.chevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileSubOpen === link.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileSubOpen === link.label && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-1 mb-2 ml-3 flex flex-col gap-1 border-l border-slate-200 dark:border-slate-800 pl-3">
                              {link.children.map((child) => (
                                <li key={child.path}>
                                  <Link
                                    to={child.path}
                                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-950/40 hover:text-primary-600 dark:hover:text-primary-400"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <NavLink
                        to={link.path}
                        end={link.path === '/'}
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-3 text-base font-semibold ${
                            isActive
                              ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400'
                              : 'text-slate-800 dark:text-slate-100'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
              <div className="border-t border-slate-200 dark:border-slate-800 p-4">
                <Link to="/admissions" className="btn-primary w-full">
                  Apply for Admission
                  <Icon.arrowRight className="w-4 h-4" />
                </Link>
                <div className="mt-4 flex items-center justify-center gap-3 text-slate-400">
                  {school.socials.map((s) => (
                    <a key={s.name} href={s.href} aria-label={s.name} className="hover:text-primary-600">
                      {Icon[s.icon]('w-5 h-5')}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
