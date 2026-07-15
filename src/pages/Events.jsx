import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import EventCard from '../components/common/EventCard.jsx';
import Reveal from '../components/common/Reveal.jsx';
import Icon from '../components/common/Icon.jsx';
import { events, latestNews } from '../data/content.js';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Events() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events & News"
        subtitle="Stay connected with everything happening at Brightfield — from academic milestones to cultural celebrations."
      />

      {/* Upcoming events */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="Calendar" title="Upcoming Events" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event, i) => (
              <EventCard key={event.title} event={event} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x">
          <SectionTitle eyebrow="In the News" title="Latest News & Updates" />
          <div className="grid gap-6 md:grid-cols-3">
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
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">{news.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{news.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
