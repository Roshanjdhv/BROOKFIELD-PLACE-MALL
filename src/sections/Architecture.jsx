import { motion } from 'framer-motion';
import winterGardenImg from '../assets/winter-garden.png';

const Architecture = () => {
  return (
    <section id="architecture" className="relative min-h-screen bg-luxury-black py-24 flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src={winterGardenImg}
          alt="Architectural Icon"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4">Architectural Icon</h2>
            <h3 className="text-luxury-white text-5xl md:text-7xl font-bold mb-8 leading-tight">
              The <span className="text-gold">Winter Garden</span> <br />
              Atrium
            </h3>
            <p className="text-luxury-white/70 text-xl font-light mb-12 leading-relaxed italic">
              "A glass cathedral for the modern era."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="bg-luxury-white/5 backdrop-blur-2xl border border-luxury-white/10 p-8 md:p-12 rounded-3xl"
          >
            <div className="space-y-8">
              <div>
                <h4 className="text-gold text-lg font-bold uppercase tracking-widest mb-4">The Design</h4>
                <p className="text-luxury-white/60 leading-relaxed text-sm md:text-base">
                  Designed by César Pelli, the Winter Garden is a 10-story glass-vaulted pavilion that houses sixteen 40-foot palm trees from the Mojave Desert. It is the heart of Brookfield Place, connecting the city to the waterfront.
                </p>
              </div>
              <div>
                <h4 className="text-gold text-lg font-bold uppercase tracking-widest mb-4">Materials</h4>
                <div className="flex flex-wrap gap-3">
                  {['Italian Marble', 'Steel Framework', 'High-Impact Glass', 'Polished Brass'].map((item) => (
                    <span key={item} className="px-3 py-2 bg-luxury-white/10 rounded-full text-[9px] md:text-[10px] text-luxury-white uppercase tracking-widest font-bold border border-gold/20">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-8">
                <button className="text-gold flex items-center space-x-2 group uppercase tracking-widest text-xs font-bold hover:text-gold-light transition-colors">
                  <span>View Technical Specs</span>
                  <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
