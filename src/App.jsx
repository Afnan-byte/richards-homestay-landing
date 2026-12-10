import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import WhyChooseUs from './components/WhyChooseUs';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 text-timber-900">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <GallerySection />
        <WhyChooseUs />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
