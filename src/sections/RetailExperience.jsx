import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import retailImg from '../assets/retail.png';

const RetailExperience = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  const brands = [
    { name: "Gucci", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop" },
    { name: "Louis Vuitton", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop" },
    { name: "Hermès", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" },
    { name: "Bottega Veneta", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=2074&auto=format&fit=crop" },
    { name: "Saint Laurent", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=2070&auto=format&fit=crop" },
    { name: "Salvatore Ferragamo", category: "Luxury Fashion", image: "https://images.unsplash.com/photo-1594932224011-042041c65451?q=80&w=2080&auto=format&fit=crop" },
  ];

  return (
    <section ref={targetRef} id="retail" className="relative h-[300vh] bg-luxury-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-6 mb-12 max-w-7xl mx-auto w-full">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4"
          >
            The Retail Experience
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white text-4xl md:text-6xl font-bold"
          >
            World-Class <span className="italic font-serif">Curated</span> Brands
          </motion.h3>
        </div>

        <motion.div style={{ x }} className="flex space-x-8 px-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="relative group flex-shrink-0 w-[300px] md:w-[450px] aspect-[4/5] overflow-hidden"
            >
              <img
                src={brand.image}
                alt={brand.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gold uppercase tracking-widest text-[10px] font-bold mb-2">
                  {brand.category}
                </p>
                <h4 className="text-luxury-white text-2xl md:text-3xl font-bold">
                  {brand.name}
                </h4>
              </div>
            </div>
          ))}
        </motion.div>
        
        <div className="absolute bottom-10 left-6 right-6 flex items-center justify-between pointer-events-none">
          <div className="h-[1px] bg-gold/20 flex-1 mr-8" />
          <span className="text-gold text-[10px] uppercase tracking-widest font-bold">
            Scroll to Navigate
          </span>
        </div>
      </div>
    </section>
  );
};

export default RetailExperience;
