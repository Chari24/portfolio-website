import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDownRight, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState(1); // Default is "02. Application Design"

  const services = [
    {
      num: '01.',
      title: 'UI/UX Design',
      desc: 'Creating user-centric designs that are visually stunning, functional, and aligned with modern usability guidelines. We focus on wireframing, prototyping, and high-fidelity mockups.',
      tags: ['User Research', 'Wireframing', 'Interactive Prototyping', 'Usability Testing'],
      img: '/images/ui-ux-design.png',
    },
    {
      num: '02.',
      title: 'Application Design',
      desc: 'Designing native and cross-platform mobile applications with smooth transitions, modern styling, and clean interfaces that users love.',
      tags: ['Cross-Platform App Design', 'Progressive Web App', 'iOS & Android', 'Design Systems'],
      img: '/images/app-design.png',
    },
    {
      num: '03.',
      title: 'Website Design',
      desc: 'Crafting beautiful, responsive websites designed to convert visitors into loyal customers. Optimizing for SEO, performance, and accessibility.',
      tags: ['Responsive Layouts', 'SaaS Landing Pages', 'Webflow Dev', 'SEO Optimization'],
      img: '/images/web-design.png',
    },
    {
      num: '04.',
      title: 'Dashboard Design',
      desc: 'Transforming complex data into intuitive, actionable dashboard interfaces that make monitoring and analytics simple.',
      tags: ['Data Visualization', 'Admin Panels', 'SaaS Products', 'User Dashboards'],
      img: '/images/dashboard-design.png',
    },
    {
      num: '05.',
      title: 'Branding & Logo',
      desc: 'Establishing powerful visual identities for brands, including logos, style guides, and typography that set you apart from competitors.',
      tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Typography Systems'],
      img: '/images/branding-logo.png',
    },
  ];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      {/* Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
        {/* Left Side Header */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            My Specialization
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black flex items-center gap-2 flex-wrap">
            Services I Provide
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Sparkles className="w-7 h-7 text-brand-orange fill-brand-orange" />
            </motion.span>
          </h2>
        </div>
        {/* Right Side Description */}
        <div className="lg:col-span-5">
          <p className="text-gray-500 font-sans font-medium text-sm leading-relaxed lg:max-w-[400px]">
            Transforming complex problems into elegant, user-friendly designs. From responsive websites to intuitive mobile apps, I deliver end-to-end solutions that drive results
          </p>
        </div>
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-4 mb-16">
        {services.map((service, index) => {
          const isExpanded = index === expandedIndex;
          return (
            <motion.div
              layout="position"
              key={index}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className={`rounded-[32px] transition-all duration-300 ${
                isExpanded 
                  ? 'bg-brand-pitch text-brand-white shadow-xl shadow-brand-pitch/10 p-8 md:p-10' 
                  : 'bg-brand-white hover:bg-gray-100/70 border border-gray-200/40 text-brand-black p-6 md:p-8'
              }`}
            >
              {/* Row Header */}
              <div 
                onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                className="flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center gap-6 md:gap-8">
                  <span className={`font-display font-extrabold text-lg md:text-xl ${isExpanded ? 'text-brand-orange' : 'text-gray-400'}`}>
                    {service.num}
                  </span>
                  <h3 className="font-display font-black text-xl md:text-3xl tracking-tight">
                    {service.title}
                  </h3>
                </div>

                {/* Arrow Icon */}
                <motion.div 
                  layout
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    isExpanded 
                      ? 'bg-brand-orange text-brand-white shadow-lg shadow-brand-orange/30' 
                      : 'bg-brand-bg text-brand-black border border-gray-200/40 hover:bg-brand-orange hover:text-brand-white'
                  }`}
                >
                  {isExpanded ? (
                    <ArrowUp className="w-5 h-5 md:w-6 md:h-6" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5 md:w-6 md:h-6" />
                  )}
                </motion.div>
              </div>

              {/* Accordion Expanded Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 mt-6 border-t border-gray-800">
                      
                      {/* Description & Sub-Skills */}
                      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                        <p className="text-gray-400 font-sans font-medium text-sm md:text-base leading-relaxed">
                          {service.desc}
                        </p>
                        
                        <div className="flex flex-wrap gap-2.5 mt-4">
                          {service.tags.map((tag, tIdx) => (
                            <span 
                              key={tIdx} 
                              className="bg-gray-900 text-gray-300 text-xs px-3.5 py-2 rounded-full font-sans font-semibold tracking-wide border border-gray-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Image Preview */}
                      <div className="lg:col-span-5 flex justify-center lg:justify-end">
                        <motion.div 
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="relative max-w-[340px] rounded-2xl overflow-hidden border border-gray-800/80 shadow-md group"
                        >
                          <img 
                            src={service.img} 
                            alt={service.title} 
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-550"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-brand-pitch/80 via-transparent to-transparent opacity-60" />
                        </motion.div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="w-full flex justify-center">
        <Magnetic strength={0.15}>
          <button className="bg-brand-orange text-brand-white hover:bg-brand-pitch hover:shadow-xl hover:shadow-brand-orange/15 px-8 py-4 rounded-full font-sans font-bold text-sm tracking-wide flex items-center gap-3 transition-all duration-300 group cursor-pointer">
            View All Services
            <span className="bg-brand-white text-brand-orange rounded-full p-1 transition-colors duration-300">
              <ArrowDownRight className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            </span>
          </button>
        </Magnetic>
      </div>

    </section>
  );
}
