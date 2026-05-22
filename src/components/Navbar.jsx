import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  const links = ['Home', 'Services', 'About', 'Projects', 'Blogs', 'Testimonials'];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-gray-200/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => {
            const el = document.getElementById('home');
            el?.scrollIntoView({ behavior: 'smooth' });
            setActiveTab('Home');
          }}
        >
          <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center text-brand-white font-display font-extrabold text-lg shadow-lg shadow-brand-orange/20 group-hover:scale-110 transition-transform">
            O
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tight text-brand-black">
            charithra<span className="text-brand-orange">.</span>
          </span>
        </motion.div>

        {/* Center: Desktop Links with Magnetic effect */}
        <div className="hidden lg:flex items-center gap-2">
          {links.map((link) => (
            <Magnetic key={link} strength={0.25}>
              <button
                onClick={() => {
                  const el = document.getElementById(link.toLowerCase());
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  setActiveTab(link);
                }}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 font-sans cursor-pointer ${
                  activeTab === link ? 'text-brand-orange' : 'text-gray-600 hover:text-brand-black'
                }`}
              >
                {link}
                {activeTab === link && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-brand-orange rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </Magnetic>
          ))}
        </div>

        {/* Right: Contact Me button */}
        <div className="hidden lg:block">
          <Magnetic strength={0.2}>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-brand-black text-brand-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-brand-orange hover:shadow-lg hover:shadow-brand-orange/30 transition-all duration-300 flex items-center gap-1.5 group cursor-pointer"
            >
              Contact Me
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </Magnetic>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-brand-black p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-brand-white border-b border-gray-200/50 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {links.map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const el = document.getElementById(link.toLowerCase());
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setActiveTab(link);
                    setIsOpen(false);
                  }}
                  className={`text-left font-display font-semibold text-lg py-1 border-b border-gray-50 transition-colors ${
                    activeTab === link ? 'text-brand-orange' : 'text-brand-black'
                  }`}
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                  setIsOpen(false);
                }}
                className="w-full bg-brand-black text-brand-white py-3.5 rounded-full font-sans font-bold text-sm tracking-wide text-center mt-2 hover:bg-brand-orange transition-colors cursor-pointer"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
