import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', msg: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.msg) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', msg: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Info */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
              <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black mb-6">
              Let's Create Something Weightless
            </h2>
            <p className="text-gray-500 font-sans font-medium text-sm md:text-base leading-relaxed">
              Have an upcoming product design, custom app layout, or a web design refresh that needs custom physics and vibrant accents? Shoot a message and let's collaborate!
            </p>
          </div>

          <div className="flex flex-col gap-5 mt-4">
            {/* Email info */}
            <div className="flex items-center gap-4 bg-brand-white border border-gray-200/40 p-4 rounded-2xl shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-sans font-bold uppercase tracking-wider">Email Me</p>
                <a href="mailto:dilharacharithra.1@gmail.com" className="text-sm font-sans font-bold text-brand-black hover:text-brand-orange transition-colors">
                  dilharacharithra.1@gmail.com
                </a>
              </div>
            </div>

            {/* Location info */}
            <div className="flex items-center gap-4 bg-brand-white border border-gray-200/40 p-4 rounded-2xl shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-sans font-bold uppercase tracking-wider">Location</p>
                <p className="text-sm font-sans font-bold text-brand-black">
                  New York, NY, USA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 bg-brand-white border border-gray-200/40 rounded-[40px] p-8 md:p-12 shadow-xl shadow-gray-250/5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Name Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-sans font-bold text-gray-500 uppercase tracking-wider">Your Name</label>
              <input 
                id="name"
                type="text" 
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-brand-bg border border-gray-200/60 rounded-2xl px-5 py-4 text-brand-black font-sans font-semibold text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                required
              />
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-sans font-bold text-gray-500 uppercase tracking-wider">Your Email</label>
              <input 
                id="email"
                type="email" 
                placeholder="e.g. john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-brand-bg border border-gray-200/60 rounded-2xl px-5 py-4 text-brand-black font-sans font-semibold text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                required
              />
            </div>

            {/* Message Input */}
            <div className="flex flex-col gap-2">
              <label htmlFor="msg" className="text-xs font-sans font-bold text-gray-500 uppercase tracking-wider">Your Message</label>
              <textarea 
                id="msg"
                rows={4}
                placeholder="Describe your design needs..."
                value={formData.msg}
                onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                className="w-full bg-brand-bg border border-gray-200/60 rounded-2xl px-5 py-4 text-brand-black font-sans font-semibold text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="mt-4">
              <Magnetic strength={0.12}>
                <button 
                  type="submit"
                  disabled={submitted}
                  className="bg-brand-black text-brand-white hover:bg-brand-orange px-8 py-4 rounded-full font-sans font-bold text-sm tracking-wide flex items-center gap-2.5 transition-all duration-300 group cursor-pointer"
                >
                  {submitted ? (
                    <>
                      Message Sent!
                      <Sparkles className="w-4 h-4 text-brand-white fill-brand-white animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </Magnetic>
            </div>

          </form>
        </div>

      </div>

    </section>
  );
}
