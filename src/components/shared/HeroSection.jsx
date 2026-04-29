import { motion } from 'framer-motion';

const HeroSection = ({ title, subtitle, backgroundImage }) => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={title} 
          className="w-full h-full object-cover scale-105"
        />
      </div>
      
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-luxury-white text-5xl md:text-8xl font-bold tracking-tighter mb-4 uppercase">
            <span className="block text-gold-light italic font-serif lowercase normal-case">{subtitle}</span>
            {title}
          </h1>
          <div className="w-24 h-1 bg-gold mx-auto mt-8" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
