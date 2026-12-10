import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

const CATEGORIES = [
  'All',
  'AC Rooms',
  'Bedroom Interiors',
  'Exterior View',
  'Common Areas',
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? siteConfig.gallery
      : siteConfig.gallery.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxItem]);

  return (
    <section id="gallery" className="bg-cream-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
            Gallery
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            Explore Our Homestay
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            Take a look inside our clean AC rooms, cozy bedroom interiors, welcoming
            common areas, and homestay exterior.
          </p>
        </Reveal>

        {/* Category Filter */}
        <Reveal className="mt-8 flex flex-wrap justify-center gap-2.5" delay={60}>
          {CATEGORIES.map((category) => {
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
        </Reveal>

        {/* Responsive Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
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
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-timber-900/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-3xl bg-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/90 text-timber-900 shadow-md transition-colors hover:bg-white"
              aria-label="Close photo preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="max-h-[78vh] w-full object-contain bg-timber-900"
            />
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-timber-900">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-timber-700">{lightboxItem.category}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
