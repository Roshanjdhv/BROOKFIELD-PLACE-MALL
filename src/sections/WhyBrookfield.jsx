import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Users, TrendingUp, MapPin, Globe } from 'lucide-react';

const destinationImg = "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&q=80&w=2000"; // Fallback placeholder

const Counter = ({ value, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (isNaN(end)) {
        setCount(value);
        return;
      }
      if (start === end) {
        setCount(value);
        return;
      }

      let totalMiliseconds = duration * 1000;
      let incrementTime = Math.max(totalMiliseconds / end, 20);

      let timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const WhyBrookfield = () => {
  const stats = [
    { label: 'Annual Foot Traffic', value: '30', suffix: 'M+', icon: Users },
    { label: 'Average HHI', value: '150', suffix: 'K+', icon: TrendingUp },
    { label: 'Retail Space', value: '300', suffix: 'K SF', icon: MapPin },
    { label: 'Global Brands', value: '100', suffix: '+', icon: Globe },
  ];

  return (
    <section id="why" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={destinationImg}
          alt="Brookfield Place Destination"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4">The Destination</h2>
            <h3 className="text-luxury-white text-4xl md:text-6xl font-bold mb-8 leading-tight">
              A Global Epicenter of <br />
              <span className="text-gold">Commerce & Culture</span>
            </h3>
            <p className="text-luxury-white/60 text-lg mb-12 leading-relaxed">
              Brookfield Place is more than a location; it's a statement. Situated at the crossroads of the Financial District and the Hudson River, it offers an unparalleled environment for brands seeking global visibility and an affluent, discerning audience.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <div key={stat.label} className="border-l-2 border-gold/30 pl-6 py-2">
                  <div className="text-gold mb-2">
                    <stat.icon size={24} />
                  </div>
                  <div className="text-luxury-white text-3xl font-bold mb-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-luxury-white/40 text-[10px] uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square bg-gold/5 rounded-full absolute -top-20 -right-20 w-80 h-80 blur-3xl animate-pulse" />
            <div className="relative z-10 bg-luxury-white/5 backdrop-blur-xl border border-luxury-white/10 p-8 rounded-2xl shadow-2xl">
               {/* Mock Chart Area */}
               <div className="h-64 flex items-end justify-between space-x-2 mb-8">
                  {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="flex-1 bg-gradient-to-t from-gold/20 to-gold rounded-t-sm"
                    />
                  ))}
               </div>
               <div className="flex justify-between text-luxury-white/40 text-[10px] uppercase tracking-widest px-2">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
               </div>
               <div className="mt-8 pt-8 border-t border-luxury-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-luxury-white text-sm font-bold">Peak Engagement</div>
                      <div className="text-gold text-xs">Thursday & Friday</div>
                    </div>
                    <div className="text-right">
                      <div className="text-luxury-white text-sm font-bold">+12.5%</div>
                      <div className="text-luxury-white/40 text-[10px]">vs Last Quarter</div>
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyBrookfield;
