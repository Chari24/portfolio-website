import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Blogs() {
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = [
    {
      id: 1,
      title: 'The Physics of UI Layouts: Anti-Gravity Floating',
      date: 'May 12, 2026',
      readTime: '5 min read',
      cat: 'Motion Design',
      img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&h=400&q=80',
      subtitle: 'Incorporating natural physical behaviors into modern digital interfaces.',
      intro: 'Traditional web layouts are static. But adding subtle micro-animations that mimic physics makes interfaces feel tactile, responsive, and premium.',
      paragraphs: [
        {
          heading: 'Why Physics in UI Matters',
          text: 'In the physical world, nothing moves instantly. Everything has inertia, weight, and friction. When digital interfaces ignore these rules, they can feel synthetic and jarring. By introducing anti-gravity drift and ease-in-out physics, we make elements feel organic and alive.'
        },
        {
          heading: 'Implementing the Drift',
          text: 'Using CSS custom keyframes or Framer Motion transitions, we implement non-linear curves that oscillate over 4.5 to 6 seconds. This slow, continuous cycle prevents visual noise while keeping the screen dynamic. A slight rotational offset (e.g. 1.5 to 2 degrees) adds a sense of weightlessness.'
        },
        {
          heading: 'User Experience Impact',
          text: 'Tactile motion physics are proven to boost dwell time and engagement. When interactive elements respond to hovering with magnetic pull and slow deceleration, users are naturally encouraged to click and explore.'
        }
      ]
    },
    {
      id: 2,
      title: 'Vibrant Orange: Creating Striking Design Accents',
      date: 'Apr 28, 2026',
      readTime: '4 min read',
      cat: 'Color Theory',
      img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&h=400&q=80',
      subtitle: 'How color hierarchy guides user attention and builds brand character.',
      intro: 'Using a primary neutral backdrop paired with a single, highly energetic accent color is a staple of contemporary premium web design.',
      paragraphs: [
        {
          heading: 'The Psychology of Brand Orange',
          text: 'Brand orange (#FF4B2B) represents energy, enthusiasm, and focus. In interfaces designed for tech startups and designers, it serves as a beacon of activity, contrasting against clean background grids.'
        },
        {
          heading: 'The 60-30-10 Rule in Action',
          text: 'To avoid overwhelming the user, we adhere strictly to layout proportions: 60% dominant light/dark neutral tones (the foundation), 30% secondary structural borders or typography, and 10% vibrant orange accents reserved exclusively for key CTA buttons and highlighted badges.'
        },
        {
          heading: 'Guiding User Conversion',
          text: 'By isolating orange to interactive endpoints, we establish an intuitive visual language. Users instantly know what can be clicked, leading to higher conversions and smoother navigation flows.'
        }
      ]
    },
    {
      id: 3,
      title: 'Mastering Figma Design Systems in 2026',
      date: 'Mar 15, 2026',
      readTime: '8 min read',
      cat: 'Design System',
      img: '/images/figma-design-systems.png',
      subtitle: 'Building reusable component structures and unified token architectures.',
      intro: 'Design systems are the backbone of modern rapid product development. Figma\'s 2026 layout variables allow closer integration between design files and front-end codebases than ever before.',
      paragraphs: [
        {
          heading: 'Establishing the Token Architecture',
          text: 'We define core styles (spacing scales, border radii, font sizes, and HSL colors) as design tokens. These tokens are mapped to Figma variables and translated directly to CSS custom properties (@theme) in our front-end builds.'
        },
        {
          heading: 'Designing for Modular Scale',
          text: 'Every component must be atomic. By designing independent buttons, inputs, and cards that accept flexible contents, we ensure layouts don\'t break when content changes. Autolayout coordinates all spacing automatically.'
        },
        {
          heading: 'Bridging Design and Development',
          text: 'A design system is only as good as its code alignment. Using automated developer handoff plugins, design variations in Figma compile directly into Tailwind configurations, keeping both platforms in perfect parity.'
        }
      ]
    }
  ];

  return (
    <section id="blogs" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            My Publications
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black flex items-center gap-2">
            Design Articles & Insights
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <Sparkles className="w-6 h-6 text-brand-orange" />
            </motion.span>
          </h2>
        </div>
        <div>
          <Magnetic strength={0.2}>
            <button className="text-sm font-sans font-bold text-brand-black hover:text-brand-orange flex items-center gap-1 cursor-pointer transition-colors duration-300">
              Read All Articles
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Grid of Blog Posts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="group bg-brand-white rounded-[32px] overflow-hidden border border-gray-200/40 p-4 shadow-xl shadow-gray-250/5 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            {/* Image Wrapper */}
            <div className="relative rounded-[24px] overflow-hidden aspect-[16/10] bg-gray-100">
              <img 
                src={post.img} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-brand-pitch text-brand-white text-[9px] font-sans font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-gray-800">
                {post.cat}
              </span>
            </div>

            {/* Content Details */}
            <div className="p-4 flex flex-col justify-between h-44 mt-3">
              <div>
                <div className="flex items-center gap-3 text-xs text-gray-400 font-sans font-medium mb-2.5">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-display font-black text-lg text-brand-black leading-snug group-hover:text-brand-orange transition-colors">
                  {post.title}
                </h3>
              </div>
              
              <div 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPost(post);
                }}
                className="flex items-center gap-1.5 text-xs font-sans font-bold text-brand-black group-hover:text-brand-orange transition-colors cursor-pointer select-none"
              >
                Read Article
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Blog Reading Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-brand-pitch/60 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="bg-brand-white w-full max-w-3xl rounded-[36px] overflow-hidden shadow-2xl border border-gray-200/40 relative max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close button */}
              <div className="absolute top-6 right-6 z-50">
                <Magnetic strength={0.15}>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="w-10 h-10 bg-brand-white/80 hover:bg-brand-orange backdrop-blur-md border border-gray-200/60 rounded-full flex items-center justify-center text-brand-black hover:text-brand-white shadow-sm transition-all duration-300 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </Magnetic>
              </div>

              {/* Scrollable Container */}
              <div className="overflow-y-auto flex-grow scrollbar-thin">
                
                {/* Header Image banner */}
                <div className="relative aspect-[21/9] w-full bg-gray-150 overflow-hidden">
                  <img 
                    src={selectedPost.img} 
                    alt={selectedPost.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-pitch/70 via-brand-pitch/10 to-transparent" />
                  
                  {/* Category label */}
                  <span className="absolute bottom-6 left-8 bg-brand-orange text-brand-white text-[9px] font-sans font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                    {selectedPost.cat}
                  </span>
                </div>

                {/* Article Content */}
                <div className="p-8 md:p-10">
                  {/* Metadata */}
                  <div className="flex items-center gap-3 text-xs text-gray-400 font-sans font-semibold mb-4">
                    <span>{selectedPost.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span>{selectedPost.readTime}</span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display font-black text-2xl md:text-3xl text-brand-black tracking-tight leading-tight mb-4">
                    {selectedPost.title}
                  </h3>
                  <p className="text-sm font-sans font-bold text-brand-orange mb-8 leading-relaxed">
                    {selectedPost.subtitle}
                  </p>

                  {/* Intro Callout */}
                  <div className="bg-brand-bg border-l-4 border-brand-orange p-5 rounded-r-2xl mb-8">
                    <p className="text-sm font-sans font-semibold text-gray-600 leading-relaxed italic">
                      "{selectedPost.intro}"
                    </p>
                  </div>

                  {/* Body Paragraphs */}
                  <div className="flex flex-col gap-8">
                    {selectedPost.paragraphs.map((p, idx) => (
                      <div key={idx}>
                        <h4 className="font-display font-bold text-lg text-brand-black mb-2.5">
                          {p.heading}
                        </h4>
                        <p className="text-sm font-sans font-medium text-gray-500 leading-relaxed">
                          {p.text}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Modal Footer CTA */}
              <div className="border-t border-gray-100 p-6 md:px-10 flex items-center justify-between bg-brand-bg/50">
                <span className="text-xs text-gray-400 font-sans font-bold">Enjoyed reading this?</span>
                <Magnetic strength={0.12}>
                  <button 
                    onClick={() => {
                      setSelectedPost(null);
                      const el = document.getElementById('contact');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-brand-black text-brand-white hover:bg-brand-orange hover:shadow-lg hover:shadow-brand-orange/20 px-6 py-3 rounded-full font-sans font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                  >
                    Subscribe for More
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
