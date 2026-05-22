import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Blogs from './components/Blogs';
import BlogsList from './components/BlogsList';
import BlogPostDetail from './components/BlogPostDetail';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'blogs-list' | 'blog-post'
  const [selectedPostId, setSelectedPostId] = useState(null);

  // Smooth routing utility that scrolls to the top of the viewport
  const navigateTo = (view, postId = null) => {
    setCurrentView(view);
    setSelectedPostId(postId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-black selection:bg-brand-orange selection:text-brand-white">
      {/* Sticky Top Header Navigation */}
      <Navbar currentView={currentView} setCurrentView={navigateTo} />
      
      {currentView === 'home' && (
        <>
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
          <Blogs onReadAll={() => navigateTo('blogs-list')} onReadArticle={(post) => navigateTo('blog-post', post.id)} />
          
          {/* Slider Testimonial Carousel */}
          <Testimonials />
          
          {/* Get In Touch Message Form */}
          <Contact />
        </>
      )}

      {currentView === 'blogs-list' && (
        <BlogsList onReadArticle={(post) => navigateTo('blog-post', post.id)} onBack={() => navigateTo('home')} />
      )}

      {currentView === 'blog-post' && (
        <BlogPostDetail postId={selectedPostId} onBack={() => navigateTo('blogs-list')} onBackToHome={() => navigateTo('home')} />
      )}
      
      {/* Bottom Footer Details */}
      <Footer />
    </div>
  );
}

export default App;
