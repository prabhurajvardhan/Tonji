import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIPASection from './components/AIPASection';
import FeaturedProperties from './components/FeaturedProperties';
import Stats from './components/Stats';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-bg-base text-text-main font-sans selection:bg-primary selection:text-bg-base">
      <Navbar />
      <Hero />
      <AIPASection />
      <FeaturedProperties />
      <Stats />
      <About />
      <Footer />
    </main>
  );
}
