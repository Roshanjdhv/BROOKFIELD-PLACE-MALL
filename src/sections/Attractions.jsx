import { motion } from 'framer-motion';
import winterGardenImg from '../assets/winter-garden.png';

const Attractions = () => {
  const events = [
    {
      title: "Movies Under the Palms",
      date: "Seasonal",
      description: "A cinematic experience like no other, set within the lush environment of the Winter Garden.",
    },
    {
      title: "Holiday Nutcracker",
      date: "December",
      description: "A cherished New York tradition, bringing the magic of the holidays to the waterfront.",
    },
    {
      title: "Art Installations",
      date: "Year Round",
      description: "Rotating exhibits from world-renowned artists transforming the atrium into a living gallery.",
    }
  ];

  return (
    <section id="attractions" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(184,134,11,0.05),transparent_70%)]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4"
          >
            Cultural Epicenter
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white text-4xl md:text-6xl font-bold"
          >
            Events & <span className="italic font-serif">Art</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative p-10 bg-luxury-white/5 border border-luxury-white/10 rounded-3xl hover:border-gold/30 transition-all group overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-all" />
              
              <div className="relative z-10">
                <span className="text-gold text-[10px] uppercase tracking-widest font-bold border-b border-gold/30 pb-2 mb-6 block w-fit">
                  {event.date}
                </span>
                <h4 className="text-luxury-white text-2xl font-bold mb-4 group-hover:text-gold transition-colors">
                  {event.title}
                </h4>
                <p className="text-luxury-white/50 leading-relaxed text-sm mb-8">
                  {event.description}
                </p>
                <button className="text-luxury-white text-[10px] uppercase tracking-widest font-bold group-hover:translate-x-2 transition-transform">
                   View Details →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative rounded-3xl overflow-hidden aspect-[21/9] border border-luxury-white/10"
        >
           <img src={winterGardenImg} alt="Art installation" className="w-full h-full object-cover opacity-60" />
           <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
           <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                 <h4 className="text-luxury-white text-2xl md:text-4xl font-bold mb-2">Luminaries</h4>
                 <p className="text-luxury-white/60 text-sm md:text-base">An annual holiday light installation that transforms the Winter Garden into a canopy of glowing lanterns.</p>
              </div>
              <button className="px-8 py-3 bg-luxury-white text-luxury-black font-bold uppercase tracking-widest text-[10px] hover:bg-gold transition-colors shrink-0">
                 Explore 2024 Schedule
              </button>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Attractions;
