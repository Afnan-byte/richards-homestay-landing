import {
  HeartHandshake,
  MapPin,
  Snowflake,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

const ICON_MAP = {
  Wallet,
  Snowflake,
  Sparkles,
  HeartHandshake,
  MapPin,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-cream-100/75 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-peach-500">
            Our Promise
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            Simple, honest hospitality focused on giving every guest a restful,
            comfortable, and affordable stay.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.features.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon] || Sparkles;
            return (
              <Reveal key={feature.id} delay={index * 70}>
                <div className="flex h-full flex-col rounded-3xl border border-cream-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-peach-300 hover:shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-peach-100 text-timber-800">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-timber-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-timber-800/75">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
