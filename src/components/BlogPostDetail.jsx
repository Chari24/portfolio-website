import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Bookmark, Copy, Check, Calendar, Clock, ChevronRight, Tag } from 'lucide-react';
import { posts } from '../data/posts';
import Magnetic from './Magnetic';

export default function BlogPostDetail({ postId, onBack, onBackToHome }) {
  const post = posts.find((p) => p.id === postId) || posts[0];
  const [copied, setCopied] = useState(false);

  // Scroll Progress Tracker Hook from Framer Motion
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  // Re-scroll to top when loading a post
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [postId]);

  // Handle Share Copy
  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Find related articles (excluding the active one)
  const relatedPosts = posts
    .filter((p) => p.id !== post.id && (p.cat === post.cat || true))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-brand-bg pb-24">
      {/* Fixed Reading Progress Bar (Hooks under Navbar, which is h-20/80px) */}
      <motion.div 
        className="fixed top-20 left-0 right-0 h-[4px] bg-brand-orange origin-left z-40"
        style={{ scaleX }}
      />

      {/* Hero Banner Area */}
      <div className="relative pt-32 pb-16 px-6 max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-xs font-sans font-bold text-gray-500">
          <button onClick={onBackToHome} className="hover:text-brand-orange cursor-pointer transition-colors">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={onBack} className="hover:text-brand-orange cursor-pointer transition-colors">Publications</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-400 font-semibold line-clamp-1">{post.title}</span>
        </div>

        {/* Action Controls */}
        <div className="flex justify-between items-center mb-8">
          <Magnetic strength={0.15}>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-xs font-sans font-bold text-gray-500 hover:text-brand-orange transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Directory
            </button>
          </Magnetic>
          
          {/* Share Links */}
          <div className="flex items-center gap-3">
            <button 
              onClick={handleCopyLink}
              className="w-9 h-9 rounded-full bg-brand-white border border-gray-200/50 flex items-center justify-center text-gray-600 hover:text-brand-orange hover:border-brand-orange transition-all duration-300 relative cursor-pointer group"
              title="Copy link to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              {copied && (
                <span className="absolute -top-9 bg-brand-pitch text-brand-white text-[9px] font-sans font-bold py-1 px-2.5 rounded shadow-md pointer-events-none whitespace-nowrap">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Post Metadata Header */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 bg-brand-pitch text-brand-white text-[9px] font-sans font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-gray-800 mb-6">
            <Tag className="w-3 h-3 text-brand-orange" />
            {post.cat}
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-brand-black leading-[1.1] mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500 font-sans font-semibold border-b border-gray-200/40 pb-8">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-orange" />
              {post.date}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-orange" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Main Cover Image */}
        <div className="rounded-[36px] overflow-hidden aspect-[21/10] bg-gray-100 shadow-xl shadow-gray-200/10 mb-12 border border-gray-200/30">
          <img 
            src={post.img} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Body Column */}
          <div className="lg:col-span-8">
            
            {/* Intro Lead */}
            <div className="border-l-4 border-brand-orange pl-6 py-1 mb-10 bg-brand-white/40 rounded-r-2xl pr-4">
              <p className="text-base font-sans font-bold text-gray-600 italic leading-relaxed">
                "{post.intro}"
              </p>
            </div>

            {/* Typography Content */}
            <div className="flex flex-col gap-10">
              {post.paragraphs.map((p, idx) => (
                <div key={idx}>
                  <h3 className="font-display font-black text-xl md:text-2xl text-brand-black mb-4 tracking-tight">
                    {p.heading}
                  </h3>
                  <p className="text-gray-500 font-sans font-medium text-sm md:text-base leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Read Complete Indicator */}
            <div className="mt-16 pt-8 border-t border-gray-200/40 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold text-xs">
                  ✓
                </div>
                <span className="text-xs text-gray-400 font-sans font-bold">You've completed reading this article</span>
              </div>
              
              <Magnetic strength={0.1}>
                <button 
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      onBackToHome();
                      setTimeout(() => {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }
                  }}
                  className="bg-brand-black text-brand-white hover:bg-brand-orange hover:shadow-lg hover:shadow-brand-orange/20 px-6 py-3 rounded-full font-sans font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                >
                  Subscribe for More
                </button>
              </Magnetic>
            </div>

          </div>

          {/* Sticky Sidebar Info Column */}
          <div className="lg:col-span-4 lg:border-l lg:border-gray-200/40 lg:pl-8">
            <div className="sticky top-32 flex flex-col gap-8">
              
              {/* Author Widget */}
              <div className="bg-brand-white p-6 rounded-[24px] border border-gray-200/40 shadow-md shadow-gray-200/5">
                <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest mb-4">Written By</h4>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-brand-orange flex items-center justify-center text-brand-white font-display font-black text-sm">
                    C
                  </div>
                  <div>
                    <h5 className="font-display font-extrabold text-sm text-brand-black">Charithra</h5>
                    <p className="text-[10px] font-sans font-bold text-brand-orange uppercase tracking-wide">Visual UI/UX Engineer</p>
                  </div>
                </div>
              </div>

              {/* Newsletter Subscriptions widget */}
              <div className="bg-brand-white p-6 rounded-[24px] border border-gray-200/40 shadow-md shadow-gray-200/5">
                <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest mb-3">Newsletter</h4>
                <p className="text-xs text-gray-500 font-sans font-medium leading-relaxed mb-4">
                  Get the latest insights on frontend layouts, design tokens, and motion curves straight to your inbox.
                </p>
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="w-full px-4 py-3 rounded-full bg-brand-bg border border-gray-200/60 font-sans font-medium text-xs mb-3 focus:outline-none focus:border-brand-orange"
                />
                <button className="w-full bg-brand-pitch text-brand-white py-3 rounded-full font-sans font-bold text-xs uppercase tracking-wide hover:bg-brand-orange transition-colors cursor-pointer">
                  Subscribe
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Related Publications Grid */}
      <div className="border-t border-gray-200/40 bg-brand-white/40 pt-16 mt-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="font-display font-black text-2xl text-brand-black mb-8 tracking-tight flex items-center gap-2">
            Related Publications
            <span className="w-4 h-1 bg-brand-orange rounded-full"></span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((rPost) => (
              <div 
                key={rPost.id}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  // Wait for smooth scroll, then navigate to detail
                  setTimeout(() => {
                    onReadArticle(rPost);
                  }, 150);
                }}
                className="group bg-brand-white border border-gray-200/30 p-4 rounded-[28px] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer flex gap-4 items-center"
              >
                <div className="w-24 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <img src={rPost.img} alt={rPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <span className="text-[9px] font-sans font-extrabold uppercase text-brand-orange tracking-wider">{rPost.cat}</span>
                  <h4 className="font-display font-black text-sm text-brand-black leading-tight group-hover:text-brand-orange transition-colors mt-1 mb-1.5 line-clamp-2">
                    {rPost.title}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-sans font-medium">{rPost.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
