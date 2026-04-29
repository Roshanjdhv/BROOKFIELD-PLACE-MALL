import { motion } from 'framer-motion';
import retailImg from '../assets/retail.png';

const DiningLifestyle = () => {
  const experiences = [
    {
      title: "Hudson River Dining",
      description: "Upscale culinary experiences with panoramic views of the Manhattan waterfront.",
      image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop",
      tags: ["Fine Dining", "Outdoor Seating"]
    },
    {
      title: "Le District",
      description: "An authentic French marketplace offering the finest grocery, cafe, and bistro experiences.",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop",
      tags: ["French Market", "Casual"]
    },
    {
      title: "Luxury Lounges",
      description: "Exclusive spaces designed for business networking and sophisticated social gatherings.",
      image: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=2070&auto=format&fit=crop",
      tags: ["Private", "Social"]
    }
  ];

  return (
    <section id="dining" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4">Lifestyle</h2>
            <h3 className="text-luxury-white text-4xl md:text-6xl font-bold mb-8 leading-tight">
              A World of <br />
              <span className="text-gold">Sophistication</span>
            </h3>
            <p className="text-luxury-white/60 text-lg leading-relaxed mb-8">
              From the iconic French marketplace Le District to chef-driven restaurants overlooking the harbor, dining at Brookfield Place is a curated social event.
            </p>
            <div className="flex space-x-6">
               <div className="text-center">
                  <div className="text-gold text-3xl font-bold">14+</div>
                  <div className="text-luxury-white/40 text-[10px] uppercase tracking-widest mt-1">Restaurants</div>
               </div>
               <div className="w-[1px] bg-luxury-white/10 h-12" />
               <div className="text-center">
                  <div className="text-gold text-3xl font-bold">25k+</div>
                  <div className="text-luxury-white/40 text-[10px] uppercase tracking-widest mt-1">Social Footprint</div>
               </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
             <div className="space-y-4">
                <div className="aspect-[3/4] bg-luxury-white/5 rounded-2xl overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="Dining" className="w-full h-full object-cover transition-all duration-700" />
                </div>
                <div className="aspect-square bg-gold/10 rounded-2xl border border-gold/20 flex items-center justify-center p-6 text-center">
                   <p className="text-gold text-xs uppercase tracking-widest font-bold">Waterfront Terrace Experience</p>
                </div>
             </div>
             <div className="space-y-4 pt-12">
                <div className="aspect-square bg-luxury-white/5 rounded-2xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" alt="Dining" className="w-full h-full object-cover transition-all duration-700" />
                </div>
                <div className="aspect-[3/4] bg-luxury-white/5 rounded-2xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop" alt="Dining" className="w-full h-full object-cover transition-all duration-700" />
                </div>
             </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-luxury-white/10 relative">
                 <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4 flex gap-2">
                    {exp.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-luxury-black/60 backdrop-blur-md text-gold text-[8px] uppercase tracking-widest rounded-full border border-gold/30">
                        {tag}
                      </span>
                    ))}
                 </div>
              </div>
              <h4 className="text-luxury-white text-xl font-bold mb-3 group-hover:text-gold transition-colors">{exp.title}</h4>
              <p className="text-luxury-white/40 text-sm leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiningLifestyle;
