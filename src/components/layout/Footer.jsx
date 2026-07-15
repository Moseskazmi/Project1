import { Link } from 'react-router-dom';
import { navLinks, school } from '../../data/content.js';
import Icon from '../common/Icon.jsx';

export default function Footer() {
  const quickLinks = navLinks.flatMap((l) =>
    l.children ? l.children.map((c) => ({ label: c.label, path: c.path })) : [{ label: l.label, path: l.path }],
  );

  return (
    <footer className="relative mt-20 overflow-hidden bg-slate-950 text-slate-300">
      <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-primary-600/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />

      <div className="container-x relative px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white">
                <Icon.graduation className="w-6 h-6" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold text-white">Brightfield</span>
                <span className="text-[11px] font-medium text-slate-400">Public School</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              {school.tagline}. A modern CBSE co-educational institution committed to academic
              excellence and holistic development since {school.estd}.
            </p>
            <div className="mt-5 flex gap-3">
              {school.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition-colors hover:bg-primary-600 hover:text-white"
                >
                  {Icon[s.icon]('w-5 h-5')}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 transition-colors hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Reach Us
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Icon.location className="mt-0.5 w-5 h-5 shrink-0 text-primary-400" />
                <span>{school.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon.phone className="w-5 h-5 shrink-0 text-primary-400" />
                <span>{school.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon.mail className="w-5 h-5 shrink-0 text-primary-400" />
                <span>{school.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon.clock className="w-5 h-5 shrink-0 text-primary-400" />
                <span>{school.hours}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Newsletter
            </h3>
            <p className="mt-5 text-sm text-slate-400">
              Get school news, event updates and admission alerts in your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex flex-col gap-3"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-primary-500"
              />
              <button type="submit" className="btn-primary w-full">
                Subscribe
                <Icon.send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
          <p className="text-xs">{school.affiliation}</p>
        </div>
      </div>
    </footer>
  );
}
