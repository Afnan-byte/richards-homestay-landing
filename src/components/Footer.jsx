import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ onNavigateSection }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <footer className="bg-timber-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="/#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-3"
            >
              <img
                src={siteConfig.brand.logo}
                alt={`${siteConfig.brand.shortName} logo`}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-peach-300/50 shadow-sm"
              />
              <div>
                <span className="block font-display text-xl font-extrabold tracking-tight text-white">
                  {siteConfig.brand.shortName}
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-peach-200">
                  Affordable AC Rooms • Est. 2026
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-200/80">
              {siteConfig.brand.footerDescription}
            </p>
            <div className="mt-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-peach-300 px-5 py-2.5 text-sm font-semibold text-timber-900 transition-colors hover:bg-peach-200"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-peach-200">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-cream-100/85 transition-colors hover:text-peach-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-peach-200">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-cream-100/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-peach-300" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-peach-200"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach-300" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine1},{' '}
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream-100/15 pt-6 text-center text-xs text-cream-200/70 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; {currentYear} {siteConfig.brand.fullName}. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            Comfortable Stay, Affordable Price.
          </p>
        </div>
      </div>
    </footer>
  );
}
