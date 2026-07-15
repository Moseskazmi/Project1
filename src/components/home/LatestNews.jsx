import { Link } from 'react-router-dom';
import { latestNews } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function LatestNews() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="News & Updates"
            title="Latest From Brightfield"
            align="left"
            className="mb-0"
          />
          <Link
            to="/events"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:gap-2.5 transition-all sm:inline-flex"
          >
            All news
            <Icon.arrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latestNews.map((news, i) => (
            <Reveal key={news.title} delay={i * 0.1}>
              <article className="group glass-card h-full overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 dark:bg-slate-900/90 px-3 py-1 text-xs font-semibold text-primary-600 dark:text-primary-400 backdrop-blur">
                    {news.category}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Icon.calendar className="w-4 h-4" />
                    {formatDate(news.date)}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {news.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {news.excerpt}
                  </p>
                  <Link
                    to="/events"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:gap-2.5 transition-all"
                  >
                    Read more
                    <Icon.arrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
