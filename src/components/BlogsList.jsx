import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Search, Sparkles, X } from 'lucide-react';
import { posts } from '../data/posts';
import Magnetic from './Magnetic';

export default function BlogsList({ onReadArticle, onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Motion Design', 'Color Theory', 'Design System', 'Typography', 'Workflow'];

  // Filtering Logic
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.intro.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.cat === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-[80vh]">
      
      {/* Top Header Controls */}
      <div className="mb-12">
        <Magnetic strength={0.15}>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-sans font-bold text-gray-500 hover:text-brand-orange transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
        </Magnetic>
      </div>

      {/* Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            Thought Leadership
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-brand-black flex items-center gap-2.5 flex-wrap">
            The Articles Directory
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            >
              <Sparkles className="w-8 h-8 text-brand-orange fill-brand-orange" />
            </motion.span>
          </h1>
          <p className="text-gray-500 font-sans font-medium text-sm md:text-base mt-4 max-w-xl leading-relaxed">
            Deep dives into visual engineering, motion curves, modern typography layout guidelines, and frontend UI design implementation.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 mb-12 border-b border-gray-200/40 pb-8">
        
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 max-w-2xl">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-sans font-bold px-5 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                  isSelected 
                    ? 'bg-brand-pitch text-brand-white border-brand-pitch shadow-md shadow-brand-pitch/5' 
                    : 'bg-brand-white text-gray-500 hover:text-brand-black hover:bg-gray-50 border-gray-200/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Search Box */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search publications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-full bg-brand-white border border-gray-200/50 shadow-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange font-sans font-medium text-xs text-brand-black transition-all duration-300"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>

      {/* Cards Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, idx) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45 }}
                key={post.id}
                onClick={() => onReadArticle(post)}
                className="group bg-brand-white rounded-[32px] overflow-hidden border border-gray-200/40 p-4 shadow-xl shadow-gray-250/5 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Image Wrapper */}
                  <div className="relative rounded-[24px] overflow-hidden aspect-[16/10] bg-gray-100 mb-5">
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
                  <div className="px-2">
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-sans font-medium mb-3">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display font-black text-xl text-brand-black leading-snug group-hover:text-brand-orange transition-colors mb-3">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 font-sans font-medium text-xs leading-relaxed line-clamp-2 mb-6">
                      {post.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-2 pb-2">
                  <div className="flex items-center gap-1.5 text-xs font-sans font-bold text-brand-black group-hover:text-brand-orange transition-colors cursor-pointer select-none">
                    Read Article
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-16 text-center"
            >
              <h3 className="text-lg font-display font-bold text-gray-600 mb-2">No publications found</h3>
              <p className="text-sm font-sans font-medium text-gray-400">
                Try adjusting your search criteria or category filter.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}
