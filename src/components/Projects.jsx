import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Mobile App', 'Web Design', 'Dashboard'];

  const projectItems = [
    {
      id: 1,
      title: 'NeoPay - Mobile Wallet',
      cat: 'Mobile App',
      img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#FF4B2B',
      subtitle: 'Next-gen digital banking for global citizens.',
      client: 'TechFlow Inc.',
      role: 'Lead Product Designer',
      year: '2026',
      tech: ['React Native', 'Framer Motion', 'Tailwind CSS', 'Figma'],
      overview: 'NeoPay is a high-performance mobile payment app that redefines digital wallets. Designed to make cross-border transactions feel effortless, the UI focuses on tactile physical response, fluid micro-interactions, and visual transparency to build trust and increase user engagement.',
      features: [
        'Real-time currency exchange telemetry with dynamic sparkline charts',
        'Biometric authentication gates and tactile swipe-to-send payment mechanics',
        'Interactive financial insights dashboard utilizing customized SVG graphs',
        'Seamless multi-wallet system backing 14 distinct global currencies'
      ]
    },
    {
      id: 2,
      title: 'FinTrack - SaaS Dashboard',
      cat: 'Dashboard',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#1A1A1A',
      subtitle: 'Advanced financial telemetry and reporting dashboard.',
      client: 'FinTrack Group',
      role: 'Principal UI/UX Architect',
      year: '2026',
      tech: ['React.js', 'D3.js', 'Tailwind CSS', 'Chart.js'],
      overview: 'FinTrack is an enterprise-level SaaS dashboard built to monitor and analyze high-volume corporate transactions in real-time. By utilizing customizable data widgets and clear typographic hierarchies, the interface drastically reduces cognitive load for account managers.',
      features: [
        'Dynamic drag-and-drop workspace configurations for finance teams',
        'Automated report scheduling with multi-format export capabilities',
        'Sub-second real-time charts powered by optimized canvas rendering',
        'Adaptive dark and light mode profiles aligned to ambient workstation lighting'
      ]
    },
    {
      id: 3,
      title: 'Zeta - SaaS Website',
      cat: 'Web Design',
      img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#FF4B2B',
      subtitle: 'Modern marketing website for collaborative cloud workspaces.',
      client: 'Zeta Labs',
      role: 'Web Creative Director',
      year: '2025',
      tech: ['Next.js', 'Framer Motion', 'Three.js', 'Tailwind CSS'],
      overview: 'A high-converting marketing website for Zeta. Focuses on premium typography, micro-interactions, and visual storytelling to guide potential clients from onboarding to conversion.',
      features: [
        'High-fidelity interactive pricing slider based on custom physics presets',
        'Embedded interactive sandbox workspace preview with full responsive testing',
        'Sub-second initial page load times optimized via Next.js server-side rendering',
        'Immersive WebGL canvas particles drifting in the background space'
      ]
    },
    {
      id: 4,
      title: 'Aura - Meditation App',
      cat: 'Mobile App',
      img: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#1A1A1A',
      subtitle: 'Immersive ambient audio and mindfulness assistant.',
      client: 'Aura Mindset Corp.',
      role: 'Mobile Product Designer',
      year: '2026',
      tech: ['React Native', 'Reanimated', 'Expo', 'Figma'],
      overview: 'Aura is a mobile mindfulness app designed to offer smooth audio transitions, relaxing color theory, and habit tracking. The layout utilizes custom motion graphics and slow drift animations.',
      features: [
        'Live binaural beats player with generative visualizer overlay',
        'Smart notification nudges powered by client-side habits learning',
        'Personalized daily check-ins showing dynamic emotional gradient mapping',
        'Offline playback modes for curated audio logs and mental wellness exercises'
      ]
    },
    {
      id: 5,
      title: 'Cryptex - Crypto Exchange',
      cat: 'Dashboard',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#FF4B2B',
      subtitle: 'Ultra-low latency cryptocurrency trading interface.',
      client: 'Cryptex Ltd.',
      role: 'Senior UI Designer',
      year: '2026',
      tech: ['React.js', 'WebSockets', 'Tailwind CSS', 'HTML5 Canvas'],
      overview: 'Cryptex is a professional cryptocurrency exchange layout prioritizing information density and speed. It offers a dark mode default, live canvas charting, and rapid order execution states.',
      features: [
        'Real-time order book ticker sync with sub-millisecond WebSocket updates',
        'Canvas-based charting libraries with support for multi-axis indicator overlays',
        'Responsive layout adjusting to multi-monitor and ultra-wide setups',
        'Configurable quick trade keyboard shortcuts and hotkeys system'
      ]
    },
    {
      id: 6,
      title: 'Verdant - E-commerce',
      cat: 'Web Design',
      img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&h=400&q=80',
      color: '#1A1A1A',
      subtitle: 'Curated plant boutique and local delivery system.',
      client: 'Verdant Botanicals',
      role: 'UI/UX & Brand Designer',
      year: '2025',
      tech: ['Shopify API', 'React.js', 'Tailwind CSS', 'Framer Motion'],
      overview: 'Verdant is an aesthetic boutique store focusing on clean visual layouts, card transitions, and a streamlined mobile checkout funnel.Charithra designed both the brand guidelines and the full web interface.',
      features: [
        'Organic HSL color theme that transitions with circadian ambient shifts',
        'Intuitive cart side-drawer with slide animations and dynamic order total tracking',
        'Geo-targeted delivery estimator synced with local courier APIs',
        'Step-by-step plant care instructions integrated with interactive schedule tools'
      ]
    }
  ];

  const filteredProjects = selectedFilter === 'All' 
    ? projectItems 
    : projectItems.filter(p => p.cat === selectedFilter);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            My Work
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black flex items-center gap-2">
            Selected Projects
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            >
              <Sparkles className="w-7 h-7 text-brand-orange" />
            </motion.span>
          </h2>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold tracking-wide transition-all duration-300 border cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-brand-black border-brand-black text-brand-white shadow-lg'
                  : 'bg-brand-white border-gray-200/60 text-gray-500 hover:bg-gray-100/70 hover:text-brand-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-brand-white rounded-[32px] overflow-hidden border border-gray-200/40 p-4 shadow-xl shadow-gray-250/5 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-orange/5 cursor-pointer"
            >
              {/* Card Image Wrapper */}
              <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] bg-gray-100">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-pitch/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Magnetic strength={0.2}>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="w-14 h-14 bg-brand-orange hover:scale-110 text-brand-white rounded-full flex items-center justify-center shadow-lg shadow-brand-orange/40 transition-transform duration-350 cursor-pointer"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </button>
                  </Magnetic>
                </div>

                {/* Category label */}
                <span className="absolute top-4 left-4 bg-brand-white/80 backdrop-blur-md text-brand-black text-[10px] font-sans font-bold uppercase tracking-wider px-3.5 py-2 rounded-full shadow-sm">
                  {project.cat}
                </span>
              </div>

              {/* Title & Details */}
              <div className="p-4 flex items-center justify-between mt-2">
                <div>
                  <h3 className="font-display font-bold text-lg md:text-xl text-brand-black group-hover:text-brand-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans font-medium mt-0.5">Charithra Dilhara • 2026</p>
                </div>
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="w-8 h-8 rounded-full border border-gray-200/50 flex items-center justify-center text-gray-400 group-hover:text-brand-orange group-hover:border-brand-orange transition-all cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-brand-pitch/60 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="bg-brand-white w-full max-w-4xl rounded-[36px] overflow-hidden shadow-2xl border border-gray-200/40 relative max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close button */}
              <div className="absolute top-6 right-6 z-50">
                <Magnetic strength={0.15}>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="w-10 h-10 bg-brand-white/80 hover:bg-brand-orange backdrop-blur-md border border-gray-200/60 rounded-full flex items-center justify-center text-brand-black hover:text-brand-white shadow-sm transition-all duration-300 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </Magnetic>
              </div>

              {/* Scrollable Container */}
              <div className="overflow-y-auto flex-grow scrollbar-thin">
                
                {/* Banner / Main Image */}
                <div className="relative aspect-[16/9] w-full bg-gray-150 overflow-hidden">
                  <img 
                    src={selectedProject.img} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-pitch/80 via-brand-pitch/20 to-transparent" />
                  
                  {/* Category & Title Overlaid at Bottom */}
                  <div className="absolute bottom-8 left-8 right-8 text-brand-white">
                    <span className="bg-brand-orange text-brand-white text-[10px] font-sans font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                      {selectedProject.cat}
                    </span>
                    <h3 className="font-display font-black text-3xl md:text-4xl text-brand-white mt-4 tracking-tight">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-gray-300 font-sans font-medium mt-2">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
                  
                  {/* Left Column: Metadata */}
                  <div className="md:col-span-4 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-8">
                    
                    {/* Client */}
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">Client</h4>
                      <p className="text-sm font-sans font-bold text-brand-black mt-1">{selectedProject.client}</p>
                    </div>

                    {/* Role */}
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">Role</h4>
                      <p className="text-sm font-sans font-bold text-brand-black mt-1">{selectedProject.role}</p>
                    </div>

                    {/* Year */}
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400">Year</h4>
                      <p className="text-sm font-sans font-bold text-brand-black mt-1">{selectedProject.year}</p>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t, idx) => (
                          <span key={idx} className="bg-brand-bg text-gray-600 text-[10px] font-sans font-bold px-2.5 py-1 rounded-md border border-gray-200/50">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Descriptions & Details */}
                  <div className="md:col-span-8 flex flex-col gap-6">
                    
                    {/* Project Overview */}
                    <div>
                      <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-brand-orange mb-2">Project Overview</h4>
                      <p className="text-sm font-sans font-medium text-gray-500 leading-relaxed">
                        {selectedProject.overview}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-brand-orange mb-3">Key Features</h4>
                      <ul className="flex flex-col gap-2.5">
                        {selectedProject.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm font-sans font-medium text-gray-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>

              </div>

              {/* Modal Footer CTA */}
              <div className="border-t border-gray-100 p-6 md:px-10 flex items-center justify-between bg-brand-bg/50">
                <span className="text-xs text-gray-400 font-sans font-bold">Have a similar project in mind?</span>
                <Magnetic strength={0.12}>
                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      const el = document.getElementById('contact');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-brand-black text-brand-white hover:bg-brand-orange hover:shadow-lg hover:shadow-brand-orange/20 px-6 py-3 rounded-full font-sans font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                  >
                    Discuss Project
                  </button>
                </Magnetic>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </section>
  );
}
