import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function CategoryGalleryPage({
  category,
  onBackHome,
  onSelectCategory,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [category?.slug]);

  useEffect(() => {
    if (lightboxIndex === null || !category) return;
    const total = category.photos.length;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && total > 1) {
        setLightboxIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, category]);

  if (!category) return null;

  const activePhoto =
    lightboxIndex !== null ? category.photos[lightboxIndex] : null;

  return (
    <section className="min-h-[80vh] bg-cream-50 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar: Back + Category Switcher */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-timber-900 shadow-sm transition-colors hover:bg-cream-100 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.galleryCategories.map((item) => {
              const isCurrent = item.slug === category.slug;
              return (
                <a
                  key={item.slug}
                  href={`/gallery/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(item.slug);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isCurrent
                      ? 'bg-timber-800 text-cream-50 shadow-sm'
                      : 'border border-cream-300 bg-white text-timber-800 hover:bg-cream-100'
                  }`}
                >
                  {item.title}
                </a>
              );
            })}
          </div>
        </div>

        {/* Category Header */}
        <div className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-block rounded-full bg-peach-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-timber-800">
              {category.title} Gallery • {category.photos.length}{' '}
              {category.photos.length === 1 ? 'Photo' : 'Photos'}
            </span>
            {category.priceLabel && (
              <span className="inline-block rounded-full bg-peach-300 px-3.5 py-1 text-xs font-bold text-timber-900">
                {category.priceLabel}
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl lg:text-5xl">
            {category.title} Photos
          </h1>
          <p className="mt-3 text-base leading-relaxed text-timber-800/85 sm:text-lg">
            {category.description}
          </p>
        </div>

        {/* Photo Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-cream-200 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-timber-700"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-timber-900/80 via-timber-900/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="inline-block rounded-full bg-peach-200/25 px-2.5 py-0.5 text-[11px] font-medium text-peach-100 backdrop-blur-sm">
                    {category.title}
                  </span>
                  <h2 className="mt-1.5 font-display text-lg font-bold tracking-tight text-white">
                    {photo.title}
                  </h2>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Direct Contact Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-timber-900 sm:text-2xl">
              Interested in our {category.title} stay?
            </h2>
            <p className="mt-1 text-sm text-timber-800/80">
              Call us directly or message on WhatsApp to check availability and
              rates.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-timber-800 px-5 py-3 text-sm font-semibold text-timber-900 transition-colors hover:bg-timber-800 hover:text-cream-50 sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl(
                `Hello ${siteConfig.brand.shortName}, I would like to inquire about ${category.title} availability and rates.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-timber-800 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-timber-700 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-peach-200" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-timber-900/85 p-2.5 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-cream-50 shadow-2xl sm:rounded-3xl"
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
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-full object-contain"
              />
              {category.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + category.photos.length) %
                          category.photos.length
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
                      setLightboxIndex(
                        (lightboxIndex + 1) % category.photos.length
                      )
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
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-timber-700">
                  {category.title} • {lightboxIndex + 1} of{' '}
                  {category.photos.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

