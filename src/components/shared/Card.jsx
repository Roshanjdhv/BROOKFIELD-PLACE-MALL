import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Card = ({ title, description, image, category }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" 
        />
        <div className="absolute top-4 left-4">
           <span className="bg-gold text-luxury-black text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
             {category}
           </span>
        </div>
      </div>
      
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-luxury-white text-xl font-bold mb-2 group-hover:text-gold transition-colors">{title}</h3>
          <p className="text-luxury-white/40 text-sm leading-relaxed max-w-[280px]">
            {description}
          </p>
        </div>
        <div className="w-10 h-10 border border-luxury-white/10 flex items-center justify-center text-luxury-white/30 group-hover:border-gold group-hover:text-gold transition-all duration-300">
           <ArrowRight size={18} />
        </div>
      </div>
    </motion.div>
  );
};

export default Card;
