import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, PencilRuler, Eye, Rocket, Sparkles } from 'lucide-react';

export default function About() {
  const [activeProcess, setActiveProcess] = useState(0);

  const stats = [
    { value: '7+', label: 'Years Experience' },
    { value: '120+', label: 'Completed Projects' },
    { value: '99%', label: 'Happy Clients' },
    { value: '10+', label: 'Design Awards' }
  ];

  const processes = [
    {
      Icon: Compass,
      title: '01. Discovery & Research',
      desc: 'Understanding the target audience, scoping user expectations, and analyzing competitor behaviors to uncover design opportunities.'
    },
    {
      Icon: PencilRuler,
      title: '02. Wireframing & UX Flow',
      desc: 'Structuring the layout, drafting screen flows, and mapping architecture before adding custom aesthetic layers.'
    },
    {
      Icon: Eye,
      title: '03. Visual & Motion Design',
      desc: "Injecting Charithra's signature \"anti-gravity\" fluid animations, applying the orange accent color system, and refining typography."
    },
    {
      Icon: Rocket,
      title: '04. Prototyping & Delivery',
      desc: 'Delivering interactive, clickable mockups that mimic real app performance, and compiling neat handover specs for developers.'
    }
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto border-b border-gray-200/40">
      
      {/* Bio and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
        
        {/* Left: Bio Details */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-brand-orange font-sans font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[2px] bg-brand-orange rounded-full"></span>
            About Charithra
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-black mb-6">
            Bridging High-Tech Logic & Futuristic Aesthetics
          </h2>
          <p className="text-gray-500 font-sans font-medium text-base leading-relaxed mb-6">
            Charithra Dilhara is a multidisciplinary UI/UX Designer and founder of Lumina Studio, currently operating out of Sri Lanka. Since 2019, he has collaborated with a global clientele to craft digital products and brand identities, focusing on modern, minimalist layouts and immersive web experiences.
          </p>
          <p className="text-gray-500 font-sans font-medium text-base leading-relaxed">
           By combining a strong foundation in Computer Science and Artificial Intelligence with advanced front-end technologies like React and Three.js, he designs digital environments that feel intelligent, sleek, and highly interactive. His work is recognized for its sophisticated dark-mode aesthetics, structural clarity, and forward-thinking UX.
          </p>
        </div>

        {/* Right: Stats Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? 1 : -1 }}
              key={idx}
              className="bg-brand-white border border-gray-200/40 p-6 rounded-[24px] text-center shadow-lg shadow-gray-200/5 hover:border-brand-orange/40 transition-all duration-300"
            >
              <h3 className="text-4xl md:text-5xl font-display font-black text-brand-orange mb-1">
                {stat.value}
              </h3>
              <p className="text-xs text-gray-500 font-sans font-semibold uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Design Process Section */}
      <div className="mt-20">
        <div className="text-center mb-16">
          <span className="text-[10px] text-brand-orange font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full">
            My Workflow
          </span>
          <h3 className="text-3xl md:text-4xl font-display font-black text-brand-black tracking-tight mt-4 flex items-center justify-center gap-2">
            The Design Process
            <Sparkles className="w-5 h-5 text-brand-orange fill-brand-orange" />
          </h3>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processes.map((proc, idx) => {
            const isActive = idx === activeProcess;
            const ProcIcon = proc.Icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveProcess(idx)}
                className={`p-8 rounded-[32px] border transition-all duration-500 cursor-default flex flex-col justify-between min-h-[260px] ${
                  isActive
                    ? 'bg-brand-pitch text-brand-white border-brand-pitch shadow-xl shadow-brand-pitch/10 scale-[1.02]'
                    : 'bg-brand-white text-brand-black border-gray-200/40 hover:bg-gray-100/30'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${
                    isActive ? 'bg-brand-orange text-brand-white' : 'bg-brand-bg text-brand-orange border border-gray-250/20'
                  }`}>
                    <ProcIcon className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-extrabold text-lg tracking-tight mb-3">
                    {proc.title}
                  </h4>
                </div>
                <p className={`text-xs font-sans font-medium leading-relaxed ${
                  isActive ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {proc.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
