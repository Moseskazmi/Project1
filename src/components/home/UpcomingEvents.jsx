import { Link } from 'react-router-dom';
import { events } from '../../data/content.js';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import EventCard from '../../components/common/EventCard.jsx';
import Reveal from '../../components/common/Reveal.jsx';
import Icon from '../../components/common/Icon.jsx';

export default function UpcomingEvents() {
  return (
    <section className="section bg-white dark:bg-slate-900/40">
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="What's Happening"
            title="Upcoming Events"
            align="left"
            className="mb-0"
          />
          <Link
            to="/events"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:gap-2.5 transition-all sm:inline-flex"
          >
            Full calendar
            <Icon.arrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 text-center sm:hidden">
            <Link to="/events" className="btn-outline">
              Full calendar
              <Icon.arrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
