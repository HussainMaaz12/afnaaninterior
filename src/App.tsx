import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FeaturedProjects from './components/FeaturedProjects';
import BeforeAfter from './components/BeforeAfter';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import Consultation from './components/Consultation';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <div className="min-h-screen font-sans bg-brand-bg relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedProjects />
        <BeforeAfter />
        <ProcessTimeline />
        <Testimonials />
        <Consultation />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;
