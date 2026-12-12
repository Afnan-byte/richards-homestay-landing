import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream-100/75 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-cream-200 shadow-soft">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-cream-50/95 px-4 py-2.5 backdrop-blur-md shadow-sm sm:bottom-4 sm:left-4 sm:right-auto sm:px-5 sm:py-3.5">
                <p className="font-display text-base font-bold tracking-tight text-timber-900">
                  {siteConfig.brand.shortName}
                </p>
                <p className="text-xs font-medium text-timber-600">
                  Warm Hospitality • Affordable AC Rooms
                </p>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <Reveal className="lg:col-span-6" delay={100}>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
              {siteConfig.about.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
              {siteConfig.about.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-timber-800/85 sm:text-lg">
              {siteConfig.about.description}
            </p>

            <ul className="mt-7 space-y-3.5">
              {siteConfig.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-timber-700"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-timber-900 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#gallery"
                className="inline-flex items-center rounded-full border border-timber-800 px-6 py-3 text-sm font-semibold text-timber-900 transition-colors hover:bg-timber-800 hover:text-cream-50"
              >
                Explore Our Homestay
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
