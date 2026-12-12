import { ArrowRight, Images } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

export default function GallerySection({ onOpenCategory }) {
  return (
    <section id="gallery" className="bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
            Gallery
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            Explore Our Homestay
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            Click any thumbnail below to view photos and pricing for AC Rooms,
            2BHK, 3BHK, 4BHK, 5BHK, 7BHK, or 11BHK stays.
          </p>
        </Reveal>

        {/* Category Thumbnail Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.galleryCategories.map((category, idx) => (
            <Reveal key={category.slug} delay={idx * 60}>
              <a
                href={`/gallery/${category.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCategory(category.slug);
                }}
                className="group relative block w-full overflow-hidden rounded-2xl bg-cream-200 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-timber-700"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={category.coverImage}
                    alt={category.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {category.priceLabel && (
                    <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full bg-peach-300 px-3.5 py-1 text-xs font-bold text-timber-900 shadow-md">
                      {category.priceLabel}
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-timber-900/85 via-timber-900/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-peach-200/25 px-2.5 py-0.5 text-[11px] font-medium text-peach-100 backdrop-blur-sm">
                      <Images className="h-3 w-3" aria-hidden="true" />
                      {category.photos.length}{' '}
                      {category.photos.length === 1 ? 'Photo' : 'Photos'}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-peach-300 px-3 py-1.5 text-xs font-semibold text-timber-900 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 sm:px-3.5">
                    <span>Open Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
