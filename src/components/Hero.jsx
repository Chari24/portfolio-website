import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ArrowDown } from 'lucide-react';
import Magnetic from './Magnetic';

// Variants for anti-gravity floating
const floatVariant = (delay = 0, yOffset = 15, duration = 4) => ({
  animate: {
    y: [0, -yOffset, 0],
    transition: {
      duration: duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay,
    },
  },
});

export default function Hero() {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
  ];

  return (
    <section id="home" className="min-h-screen bg-brand-bg pt-28 pb-16 px-6 max-w-7xl mx-auto flex flex-col justify-between relative overflow-hidden">
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 -z-10 pointer-events-none" />

      {/* Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6 lg:mt-12 flex-grow">
        
        {/* Left Side: Testimonial Card */}
        <div className="lg:col-span-3 flex justify-center lg:justify-start z-10 order-2 lg:order-1">
          <motion.div 
            variants={floatVariant(0, 15, 4.5)} 
            animate="animate"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
            className="flex flex-col gap-6 w-full max-w-[280px]"
          >
            <div className="bg-brand-white p-6 rounded-[32px] shadow-xl shadow-gray-200/5 border border-gray-200/40 hover:border-brand-orange/30 transition-all duration-500 cursor-default flex flex-col gap-4">
              {/* Quote Mark */}
              <span className="text-brand-orange font-display text-5xl font-black leading-none -mb-2">“</span>
              
              <p className="text-[12px] font-sans font-medium text-gray-500 leading-relaxed">
               Charithra's attention to motion physics and user flows transformed our product conversions.
              </p>
              
              {/* Overlapping Avatars */}
              <div className="flex items-center gap-1 mt-2">
                <div className="flex -space-x-2.5">
                  {avatars.map((url, idx) => (
                    <img 
                      key={idx} 
                      src={url} 
                      alt="Client Avatar" 
                      className="w-7 h-7 rounded-full object-cover border-2 border-brand-white shadow-sm"
                    />
                  ))}
                </div>
                <span className="text-[9px] text-gray-400 font-sans font-bold uppercase tracking-wider ml-1.5">
                  Trusted by Clients
                </span>
              </div>

              {/* Author Info */}
              <div className="border-t border-gray-100 pt-3 mt-1 flex flex-col">
                <span className="text-xs font-display font-extrabold text-brand-black">Sarah Jenkins</span>
                <span className="text-[9px] text-gray-400 font-sans font-semibold">CEO at TechFlow</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center Side: Title and Portrait Image */}
        <div className="lg:col-span-6 flex flex-col items-center text-center z-20 order-1 lg:order-2">
          
          {/* Subtitle */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4"
          >
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            Hello There!
          </motion.div>
          
          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black tracking-tight text-brand-black mb-4 select-none"
          >
            I'm <span className="text-brand-orange drop-shadow-sm">Charithra</span>
            <motion.span
              animate={{ rotate: [0, 15, 0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="inline-block ml-2 text-brand-black vertical-middle align-baseline"
            >
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-brand-black inline fill-brand-black" />
            </motion.span>
          </motion.h1>
          
          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-gray-500 font-sans font-semibold tracking-wide mb-8"
          >
            Developer based in SL
          </motion.p>

          {/* Portrait Container */}
          <motion.div 
            variants={floatVariant(0.3, 12, 5.0)}
            animate="animate"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-72 h-72 md:w-96 md:h-96 group/portrait"
          >
            {/* Arch-shaped Container wrapping Background and Image */}
            <div className="absolute inset-0 rounded-t-full rounded-b-[40%] scale-[0.98] shadow-2xl overflow-hidden border border-gray-200/20 bg-brand-orange transition-all duration-1000">
              {/* Decorative bubble details */}
              <div className="absolute top-12 left-6 w-12 h-12 rounded-full border-2 border-brand-white/20" />
              <div className="absolute bottom-16 right-8 w-20 h-20 rounded-full border-4 border-brand-white/10" />

              {/* Sunburst rays decoration */}
              <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full border-[3px] border-dashed border-white/10 opacity-30 animate-[spin_80s_linear_infinite]" />
              
              {/* The main portrait image */}
              <img 
                src="/images/2233.jpg" 
                alt="chari"
                className="absolute inset-0 w-full h-full object-cover object-top z-10 filter brightness-[1.03] contrast-[1.01]"
              />
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="flex items-center gap-4 mt-8 z-30"
          >
            <Magnetic strength={0.15}>
              <button 
                onClick={() => {
                  const el = document.getElementById('projects');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-brand-black text-brand-white hover:bg-brand-orange hover:shadow-xl hover:shadow-brand-orange/30 px-7 py-3.5 rounded-full font-sans font-bold text-sm flex items-center gap-3 transition-all duration-300 group cursor-pointer"
              >
                Portfolio 
                <span className="bg-brand-orange group-hover:bg-brand-white text-brand-white group-hover:text-brand-orange rounded-full p-1 transition-colors duration-300">
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                </span>
              </button>
            </Magnetic>
            <Magnetic strength={0.15}>
              <button 
                onClick={() => {
                  const el = document.getElementById('contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-brand-white text-brand-black border-2 border-brand-black hover:bg-brand-black hover:text-brand-white px-8 py-3.5 rounded-full font-sans font-bold text-sm transition-all duration-300 cursor-pointer"
              >
                Hire Me
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Side: Spinning badge & Scattered Skills */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-between h-full min-h-[400px] z-10 order-3 relative">
          
          {/* Circular Rotating Hire Badge */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-28 h-28 flex items-center justify-center relative cursor-pointer"
            onClick={() => {
              const el = document.getElementById('contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full select-none">
              <path 
                id="textPath" 
                d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" 
                fill="none" 
              />
              <text className="fill-brand-black text-[9.8px] font-display font-extrabold uppercase tracking-[0.24em]">
                <textPath href="#textPath" startOffset="0%">
                  HIRE ME • HIRE ME • HIRE ME •
                </textPath>
              </text>
            </svg>
            <div className="w-5 h-5 bg-brand-orange rounded-full absolute flex items-center justify-center shadow-lg shadow-brand-orange/40">
              <Sparkles className="w-2.5 h-2.5 text-brand-white fill-brand-white" />
            </div>
          </motion.div>

          {/* Staggered Floating Skills */}
          <div className="relative w-full h-[250px] mt-6 lg:mt-0">
            {/* Tag 1: Prototype */}
            <motion.div 
              variants={floatVariant(0.2, 12, 4.8)}
              animate="animate"
              className="absolute top-0 right-16 lg:right-24"
            >
              <span className="bg-brand-pitch text-brand-white text-xs px-4 py-2.5 rounded-full font-sans font-semibold tracking-wide shadow-md cursor-default select-none border border-gray-800">
                Prototype
              </span>
            </motion.div>
            
            {/* Tag 2: Dashboard */}
            <motion.div 
              variants={floatVariant(0.9, 15, 5.5)}
              animate="animate"
              className="absolute top-12 right-0 lg:-right-4"
            >
              <span className="bg-brand-orange text-brand-white text-xs px-4 py-2.5 rounded-full font-sans font-semibold tracking-wide shadow-md cursor-default select-none">
                Dashboard
              </span>
            </motion.div>
            
            {/* Tag 3: Mobile App Design */}
            <motion.div 
              variants={floatVariant(0.5, 13, 5.0)}
              animate="animate"
              className="absolute top-28 right-8 lg:right-12"
            >
              <span className="bg-brand-pitch text-brand-white text-xs px-4 py-2.5 rounded-full font-sans font-semibold tracking-wide shadow-md flex items-center gap-1.5 cursor-default select-none border border-gray-800">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                Mobile App Design
              </span>
            </motion.div>
            
            {/* Tag 4: Design System */}
            <motion.div 
              variants={floatVariant(1.4, 18, 5.8)}
              animate="animate"
              className="absolute top-44 right-16 lg:right-20"
            >
              <span className="bg-brand-orange text-brand-white text-xs px-4 py-2.5 rounded-full font-sans font-semibold tracking-wide shadow-md cursor-default select-none">
                Design System
              </span>
            </motion.div>
            
            {/* Tag 5: Website Design */}
            <motion.div 
              variants={floatVariant(0.7, 10, 4.5)}
              animate="animate"
              className="absolute top-56 right-0 lg:-right-2"
            >
              <span className="bg-brand-pitch text-brand-white text-xs px-4 py-2.5 rounded-full font-sans font-semibold tracking-wide shadow-md cursor-default select-none border border-gray-800">
                Website Design
              </span>
            </motion.div>
          </div>

          {/* Social Icons (Bottom Right) */}
          <div className="flex flex-col items-center lg:items-end gap-2 mt-8 lg:mt-0 select-none">
            <span className="text-[10px] text-gray-400 font-sans font-bold uppercase tracking-widest mb-1">Follow Us On</span>
            <div className="flex items-center gap-3">
              {[
                { 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z"/>
                    </svg>
                  ), 
                  url: 'https://www.linkedin.com/in/charithra-dilhara-387aa61b8/' 
                },
                { 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  ), 
                  url: 'https://github.com/Chari24' 
                },
                { 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 7h-7v1.5h7V7zm-11.2 5c0-2-1.4-3.5-3.8-3.5H3v10.9h4.5c3 0 4.3-1.8 4.3-3.9 0-1.6-.8-2.8-2-3.1 1.6-.3 2.2-1.7 2.2-3.5v.1zm-4.2-1.7c1.2 0 1.9.6 1.9 1.6s-.7 1.6-1.9 1.6H5.2V10.3h2.6zm.4 5.9H5.2v-3.2h2.8c1.3 0 2.1.7 2.1 1.6 0 1.1-.8 1.6-2.1 1.6zm14.7-2.6c0-2.8-2-4.8-4.8-4.8-3 0-5.1 2.1-5.1 5.2s2 5.2 5.1 5.2c2.5 0 4.1-1.3 4.7-3.1h-2.1c-.4.8-1.3 1.3-2.5 1.3-1.8 0-2.8-1-2.9-2.7h7.6c.1-.4.1-.7.1-1.1zm-7.6-1c.1-1.6 1-2.5 2.7-2.5 1.6 0 2.4.9 2.5 2.5h-5.2z"/>
                    </svg>
                  ), 
                  url: 'https://www.behance.net/chariii' 
                },
              ].map((social, i) => (
                <Magnetic key={i} strength={0.25}>
                  <a 
                    href={social.url} 
                    className="w-8 h-8 rounded-full bg-brand-white border border-gray-200/60 flex items-center justify-center text-gray-600 hover:text-brand-orange hover:border-brand-orange hover:shadow-md transition-all duration-300 cursor-pointer"
                  >
                    {social.svg}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Down Scroll Arrow */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        onClick={() => {
          const el = document.getElementById('services');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="w-full flex justify-center mt-12 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full border border-gray-200 bg-brand-white flex items-center justify-center text-gray-500 hover:text-brand-orange hover:border-brand-orange transition-colors">
          <ArrowDown className="w-4 h-4" />
        </div>
      </motion.div>
      
    </section>
  );
}
