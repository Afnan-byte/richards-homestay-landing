import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import CategoryGalleryPage from './components/CategoryGalleryPage';
import GoogleReviewsSection from './components/GoogleReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { siteConfig } from './config/siteConfig';

function getGallerySlugFromPath(pathname) {
  const match = pathname.match(/^\/gallery\/([^/]+)\/?$/i);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  const exists = siteConfig.galleryCategories.some((c) => c.slug === slug);
  return exists ? slug : null;
}

export default function App() {
  const [activeGallerySlug, setActiveGallerySlug] = useState(() =>
    getGallerySlugFromPath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setActiveGallerySlug(getGallerySlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openCategoryPage = (slug) => {
    const targetPath = `/gallery/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveGallerySlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (hash = '') => {
    const wasSubPage = Boolean(activeGallerySlug);
    if (window.location.pathname !== '/' || hash) {
      window.history.pushState({}, '', hash ? `/${hash}` : '/');
    }
    setActiveGallerySlug(null);

    if (hash) {
      const scrollToTarget = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      };
      if (wasSubPage) {
        setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeCategory = activeGallerySlug
    ? siteConfig.galleryCategories.find((c) => c.slug === activeGallerySlug)
    : null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream-50 text-timber-900">
      <Navbar
        onNavigateSection={(href) => navigateHome(href)}
        isSubPage={Boolean(activeCategory)}
      />
      <main>
        {activeCategory ? (
          <CategoryGalleryPage
            category={activeCategory}
            onBackHome={() => navigateHome('#gallery')}
            onSelectCategory={openCategoryPage}
          />
        ) : (
          <>
            <Hero />
            <AboutSection />
            <GallerySection onOpenCategory={openCategoryPage} />
            <GoogleReviewsSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer onNavigateSection={(href) => navigateHome(href)} />
    </div>
  );
}
