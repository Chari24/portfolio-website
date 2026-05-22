import { ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-bg py-12 px-6 border-t border-gray-200/40 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Brand Block */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-brand-white font-display font-extrabold text-base">
            O
          </div>
          <span className="text-xl font-display font-black tracking-tight text-brand-black">
            Charithra<span className="text-brand-orange">.</span>
          </span>
        </div>

        {/* Quick Links & Copyright */}
        <div className="flex flex-col md:items-end gap-3 text-left md:text-right">
          <p className="text-xs text-gray-400 font-sans font-semibold">
            © {new Date().getFullYear()} Charithra Dilhara. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-sans font-medium text-gray-500">
            <a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Scroll To Top */}
        <div className="flex items-center justify-start md:justify-end">
          <Magnetic strength={0.2}>
            <button 
              onClick={scrollUp}
              className="w-10 h-10 rounded-full border border-gray-200 bg-brand-white text-gray-600 hover:text-brand-orange hover:border-brand-orange transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </Magnetic>
        </div>

      </div>
    </footer>
  );
}
