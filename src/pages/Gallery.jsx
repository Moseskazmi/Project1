import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import GalleryGrid from '../components/common/GalleryGrid.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { galleryImages } from '../data/content.js';

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments at Brightfield"
        subtitle="A glimpse into life on campus — learning, celebrating, competing and growing together."
      />
      <section className="section">
        <div className="container-x">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
      <section className="section bg-white dark:bg-slate-900/40">
        <div className="container-x text-center">
          <Reveal>
            <SectionTitle eyebrow="Follow Us" title="See More on Social" />
            <p className="-mt-6 text-slate-600 dark:text-slate-400">Follow our social channels for daily updates and stories.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
