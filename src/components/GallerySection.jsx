import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

const SECTION_CATEGORIES = ['AC Rooms', '4BHK', '3BHK', '5BHK', '7BHK'];
const FILTER_TABS = ['All', ...SECTION_CATEGORIES];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const sectionRef = useRef(null);

  const sectionItems =
    activeCategory === 'All'
      ? []
      : siteConfig.gallery.filter((item) => item.category === activeCategory);

  // Build one cover thumbnail per section when viewing 'All'
  const categoryCovers = SECTION_CATEGORIES.map((category) => {
    const items = siteConfig.gallery.filter((item) => item.category === category);
    return {
      category,
      cover: items[0],
      count: items.length,
    };
  }).filter((entry) => Boolean(entry.cover));

  const goToSection = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && sectionItems.length > 1) {
        setLightboxIndex((prev) => (prev + 1) % sectionItems.length);
      } else if (e.key === 'ArrowLeft' && sectionItems.length > 1) {
        setLightboxIndex(
          (prev) => (prev - 1 + sectionItems.length) % sectionItems.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, sectionItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? sectionItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-cream-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
            Gallery
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            {activeCategory === 'All'
              ? 'Explore Our Homestay'
              : `${activeCategory} Gallery`}
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            {activeCategory === 'All'
              ? 'Select any thumbnail below to open the gallery for AC Rooms, 4BHK, 3BHK, 5BHK, or 7BHK.'
              : `Viewing ${sectionItems.length} ${
                  sectionItems.length === 1 ? 'photo' : 'photos'
                } in ${activeCategory}. Click any photo to enlarge.`}
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {FILTER_TABS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-timber-800 text-cream-50 shadow-sm'
                    : 'border border-cream-300 bg-white text-timber-800 hover:bg-cream-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* All View: Section Cover Thumbnails -> clicking opens that section's gallery */}
        {activeCategory === 'All' ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCovers.map(({ category, cover, count }) => (
              <button
                key={category}
                type="button"
                onClick={() => goToSection(category)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-cream-200 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-timber-700"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={cover.image}
                    alt={`${category} gallery thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-timber-900/85 via-timber-900/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-peach-200/25 px-2.5 py-0.5 text-[11px] font-medium text-peach-100 backdrop-blur-sm">
                      {count} {count === 1 ? 'Photo' : 'Photos'}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                      {category}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-peach-300 px-3.5 py-1.5 text-xs font-semibold text-timber-900 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                    <span>View Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Section Gallery View */
          <div className="mt-10">
            <div className="mb-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-timber-900 shadow-sm transition-colors hover:bg-cream-100 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Sections</span>
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sectionItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-cream-200 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-timber-700"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-timber-900/80 via-timber-900/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <span className="inline-block rounded-full bg-peach-200/25 px-2.5 py-0.5 text-[11px] font-medium text-peach-100 backdrop-blur-sm">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Section Photos */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-timber-900/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/90 text-timber-900 shadow-md transition-colors hover:bg-white"
              aria-label="Close photo preview"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-timber-900">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[75vh] w-full object-contain"
              />
              {sectionItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + sectionItems.length) %
                          sectionItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/90 text-timber-900 shadow-md transition-colors hover:bg-white"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % sectionItems.length)
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/90 text-timber-900 shadow-md transition-colors hover:bg-white"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-timber-900">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-timber-700">
                  {activeLightboxItem.category} • {lightboxIndex + 1} of{' '}
                  {sectionItems.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
