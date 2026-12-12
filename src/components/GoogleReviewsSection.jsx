import { ExternalLink, MapPin, MessageSquarePlus, Quote, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

function GoogleLogoIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection() {
  const { googleProfileUrl, subtitle, items } = siteConfig.googleReviews;

  return (
    <section id="reviews" className="bg-cream-100/75 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-50 ring-1 ring-cream-200">
                <GoogleLogoIcon />
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-timber-900 sm:text-3xl">
                  Google Reviews
                </h2>
                <p className="mt-1 text-sm text-timber-800/80 sm:text-base">
                  {subtitle}
                </p>
              </div>
            </div>

            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-timber-800 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-timber-700 sm:w-auto"
            >
              <span>View on Google</span>
              <ExternalLink className="h-4 w-4 text-peach-200" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {items.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {items.map((review, index) => (
              <Reveal key={review.id} delay={index * 80}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-cream-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-peach-300 hover:shadow-soft">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-peach-400 text-peach-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-5 w-5 text-peach-300"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-timber-800/90 sm:text-base">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-cream-100 pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-timber-900">
                        {review.author}
                      </p>
                      <p className="text-xs text-timber-600">{review.stayType}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-timber-600">
                      <GoogleLogoIcon />
                      <span>{review.timeAgo}</span>
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-peach-100 px-3 py-1 text-xs font-semibold text-timber-800">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Google Business Profile
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-timber-900">
                    Read Verified Guest Reviews on Google
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-timber-800/80 sm:text-base">
                    Check live guest ratings, photos, and directions directly on
                    our Google Business Profile for {siteConfig.brand.shortName}{' '}
                    in {siteConfig.contact.addressLine2}.
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-timber-800 px-5 py-2.5 text-sm font-semibold text-timber-900 transition-colors hover:bg-timber-800 hover:text-cream-50"
                  >
                    <span>Open Google Reviews</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-cream-200 bg-white p-6 shadow-card sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-peach-100 px-3 py-1 text-xs font-semibold text-timber-800">
                    <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    Guest Feedback
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-timber-900">
                    Stayed With Us Recently?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-timber-800/80 sm:text-base">
                    Your feedback helps future travellers and families discover
                    comfortable and affordable stays at{' '}
                    {siteConfig.brand.shortName}.
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-peach-300 px-5 py-2.5 text-sm font-semibold text-timber-900 transition-colors hover:bg-peach-200"
                  >
                    <span>Leave a Google Review</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
