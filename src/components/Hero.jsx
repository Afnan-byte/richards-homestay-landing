import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[78vh] items-center overflow-hidden pt-20 sm:min-h-[85vh]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        {/* Warm Timber & Slate Roof Overlay Scrim matching the brand logo */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-timber-900/90 via-timber-800/70 to-slateRoof-800/45"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.hero.heading}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-100/95 sm:text-lg">
            {siteConfig.hero.subheading}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-peach-300 px-7 py-3.5 text-base font-semibold text-timber-900 shadow-lg transition-all duration-200 hover:bg-peach-200 hover:shadow-xl active:scale-[0.98]"
            >
              <span>Explore Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/45 bg-slateRoof-800/80 px-7 py-3.5 text-base font-semibold text-cream-50 backdrop-blur-sm transition-all duration-200 hover:bg-slateRoof-700 hover:border-cream-100 active:scale-[0.98]"
            >
              <MapPin className="h-5 w-5 text-peach-300" aria-hidden="true" />
              <span>Plan Your Stay</span>
            </a>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cream-100/95">
            <Phone className="h-4 w-4 text-peach-300" aria-hidden="true" />
            <span>Call us:</span>
            <a
              href={siteConfig.contact.phoneHref}
              className="font-semibold text-white underline decoration-peach-300/70 underline-offset-4 hover:text-peach-200"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
