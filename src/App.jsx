import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Blogs from './components/Blogs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-black selection:bg-brand-orange selection:text-brand-white">
      {/* Sticky Top Header Navigation */}
      <Navbar />
      
      {/* Hero Intro Section (The main Anti-Gravity floating zone) */}
      <Hero />
      
      {/* Infinite Horizontal Scrolling Banner */}
      <Marquee />
      
      {/* Services Specialization Accordion */}
      <Services />
      
      {/* About Section with statistics and process steps */}
      <About />
      
      {/* Selected Portfolio Projects with filters */}
      <Projects />
      
      {/* Thought leadership blog posts */}
      <Blogs />
      
      {/* Slider Testimonial Carousel */}
      <Testimonials />
      
      {/* Get In Touch Message Form */}
      <Contact />
      
      {/* Bottom Footer Details */}
      <Footer />
    </div>
  );
}

export default App;
