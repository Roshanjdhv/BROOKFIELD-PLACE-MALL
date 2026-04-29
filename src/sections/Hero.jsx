import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import winterGardenImg from '../assets/winter-garden.png';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={winterGardenImg}
          alt="Winter Garden"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/30 via-transparent to-luxury-black/30 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-gold uppercase tracking-[0.5em] text-sm md:text-base font-bold mb-6"
        >
          Brookfield Place New York
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-luxury-white text-5xl md:text-8xl font-bold leading-tight tracking-tight mb-8"
        >
          WHERE GLOBAL BRANDS <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
            MEET GLOBAL INFLUENCE
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center mt-12"
        >
          <p className="text-luxury-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
            An iconic waterfront destination where commerce, culture, and luxury collide in the heart of Lower Manhattan.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-4 bg-gold hover:bg-gold-light text-luxury-black font-bold uppercase tracking-widest transition-all">
              Explore Spaces
            </button>
            <button className="px-8 py-4 border border-luxury-white/30 hover:border-gold text-luxury-white font-bold uppercase tracking-widest transition-all">
              Watch Film
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-luxury-white/40 uppercase tracking-[0.3em] text-[10px] mb-2">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
