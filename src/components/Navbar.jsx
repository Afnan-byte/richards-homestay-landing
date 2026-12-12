import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Navbar({ onNavigateSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    setIsOpen(false);
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-md shadow-sm border-b border-cream-200'
          : 'bg-cream-50/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="/#home"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          onClick={(e) => handleLinkClick(e, '#home')}
        >
          <img
            src={siteConfig.brand.logo}
            alt={`${siteConfig.brand.navbarName} logo`}
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-timber-200 shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-extrabold tracking-tight text-timber-900 sm:text-lg lg:text-xl">
              {siteConfig.brand.navbarName}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-timber-600 sm:block">
              Affordable AC Rooms
            </span>
          </div>
        </a>

        {/* Desktop Links + Visible Plain-Text Phone (lg+ so tablets use clean drawer without crowding) */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="whitespace-nowrap text-sm font-semibold text-timber-800 transition-colors hover:text-peach-500"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-timber-200 bg-white px-4 py-2 text-sm font-semibold text-timber-900 shadow-sm transition-colors hover:border-timber-800 hover:bg-cream-100"
          >
            <Phone className="h-4 w-4 text-timber-700" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-timber-900 transition-colors hover:bg-cream-100 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile / Tablet Drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-cream-200 bg-cream-50 transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-transparent'
        }`}
      >
        <div className="space-y-1 px-4 pb-5 pt-3">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-timber-900 transition-colors hover:bg-cream-100"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={siteConfig.contact.phoneHref}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-timber-200 bg-white px-5 py-3 text-base font-semibold text-timber-900 shadow-sm transition-colors hover:bg-cream-100"
            >
              <Phone className="h-4 w-4 text-timber-700" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
