import { motion } from 'framer-motion';
import { Camera, MessageCircle, Globe, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-black border-t border-luxury-white/10 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 border-2 border-gold flex items-center justify-center">
                <span className="text-gold font-bold text-lg">B</span>
              </div>
              <span className="text-luxury-white font-bold tracking-widest">
                BROOKFIELD PLACE
              </span>
            </div>
            <p className="text-luxury-white/40 max-w-sm leading-relaxed">
              New York’s most iconic destination for luxury shopping, fine dining, and world-class events. Located in the heart of Lower Manhattan.
            </p>
          </div>
          
          <div>
            <h5 className="text-luxury-white font-bold uppercase tracking-widest text-xs mb-6">Navigation</h5>
            <ul className="space-y-4 text-luxury-white/40 text-sm">
              <li><a href="#why" className="hover:text-gold transition-colors">Why Brookfield</a></li>
              <li><a href="#retail" className="hover:text-gold transition-colors">Retail</a></li>
              <li><a href="#architecture" className="hover:text-gold transition-colors">Architecture</a></li>
              <li><a href="#events" className="hover:text-gold transition-colors">Events</a></li>
              <li><a href="/admin" className="hover:text-gold transition-colors font-bold text-gold/60">Admin</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-luxury-white font-bold uppercase tracking-widest text-xs mb-6">Connect</h5>
            <div className="flex space-x-4">
              {[Camera, MessageCircle, Globe, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-luxury-white/10 flex items-center justify-center text-luxury-white/40 hover:text-gold hover:border-gold transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-luxury-white/5 text-luxury-white/20 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2026 Brookfield Place New York. All Rights Reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-luxury-white">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
