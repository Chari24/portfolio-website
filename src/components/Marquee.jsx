import { motion } from 'framer-motion';

export default function Marquee() {
  const items = [
    'Web development',
    'Dashboard design',
    'Wireframe',
    'Software development',
    'Mobile App Development',
    'Design System'
  ];

  return (
    <div className="w-full bg-brand-pitch py-6 md:py-8 overflow-hidden relative select-none border-y border-brand-orange/20 shadow-lg shadow-brand-pitch/10">
      
      {/* Scroll container */}
      <div className="flex w-max">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: 18,
          }}
          className="flex whitespace-nowrap gap-12 pr-12 items-center text-brand-white font-display font-extrabold text-xl md:text-3xl uppercase tracking-[0.08em]"
        >
          {/* Original set */}
          {items.map((item, idx) => (
            <div key={`orig-${idx}`} className="flex items-center gap-12">
              <span>{item}</span>
              {/* Vibrant orange 4-point star icon */}
              <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-8 md:h-8 fill-brand-orange text-brand-orange drop-shadow-[0_0_4px_rgba(255,75,43,0.3)]">
                <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
              </svg>
            </div>
          ))}

          {/* Duplicated set for seamless wrap */}
          {items.map((item, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-12">
              <span>{item}</span>
              <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-8 md:h-8 fill-brand-orange text-brand-orange drop-shadow-[0_0_4px_rgba(255,75,43,0.3)]">
                <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
              </svg>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
