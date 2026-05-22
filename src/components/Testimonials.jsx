import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'CEO at TechFlow',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
      text: "charithra's eye for motion physics is unmatched. He transformed our complex interface into a simple, weightless, and gorgeous user experience. Conversions increased by 40% in just two months!",
      rating: 5
    },
    {
      name: 'Michael Chang',
      role: 'Head of Product at FinGo',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80',
      text: 'Working with charithra was a breeze. He designed our entire SaaS dashboard ecosystem from scratch, adhering to an extremely clean grid and implementing custom motion guidelines. Exceptional designer.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      role: 'Co-founder of Aura Health',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&h=100&q=80',
      text: 'charithra did an outstanding job branding and designing our mobile application. His zero-gravity aesthetic aligns perfectly with our wellness vision. Highly recommended!',
      rating: 5
    }
  ];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
          <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
          Testimonials
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black flex items-center justify-center gap-2">
          What My Clients Say
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          >
            <Sparkles className="w-6 h-6 text-brand-orange fill-brand-orange" />
          </motion.span>
        </h2>
      </div>

      {/* Main Review Card & Controls */}
      <div className="max-w-4xl mx-auto relative bg-brand-white border border-gray-200/40 rounded-[40px] p-8 md:p-14 shadow-xl shadow-gray-250/5">
        
        {/* Testimonial Content Slide */}
        <div className="min-h-[220px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-6"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(reviews[index].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-xl md:text-2xl font-display font-bold leading-relaxed text-brand-black">
                “{reviews[index].text}”
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-4">
                <img 
                  src={reviews[index].avatar} 
                  alt={reviews[index].name} 
                  className="w-12 h-12 rounded-full object-cover border border-gray-200"
                />
                <div>
                  <h4 className="font-display font-extrabold text-base text-brand-black">
                    {reviews[index].name}
                  </h4>
                  <p className="text-xs text-gray-500 font-sans font-semibold">
                    {reviews[index].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-3 absolute bottom-8 right-8 md:bottom-14 md:right-14">
          <Magnetic strength={0.25}>
            <button 
              onClick={handlePrev}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-black hover:bg-brand-orange hover:text-brand-white hover:border-brand-orange transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </Magnetic>
          <Magnetic strength={0.25}>
            <button 
              onClick={handleNext}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-black hover:bg-brand-orange hover:text-brand-white hover:border-brand-orange transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </Magnetic>
        </div>

      </div>

    </section>
  );
}
