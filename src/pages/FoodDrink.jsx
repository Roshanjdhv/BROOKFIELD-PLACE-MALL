import { useState, useMemo } from 'react';
import HeroSection from '../components/shared/HeroSection';
import FilterSidebar from '../components/shared/FilterSidebar';
import Card from '../components/shared/Card';
import { UtensilsCrossed } from 'lucide-react';
import { motion } from 'framer-motion';

const FOOD_DATA = [
  { id: 1, title: 'Blue Ribbon Sushi Bar', category: 'Dining', description: 'Premium sushi dining experience', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, title: 'Le District', category: 'Market', description: 'French-inspired marketplace and dining', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db06?q=80&w=2070&auto=format&fit=crop' },
  { id: 3, title: 'Black Seed Bagels', category: 'Casual', description: 'Artisan bagels with NYC roots', image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, title: 'Chop\'t', category: 'Healthy', description: 'Fresh salad-focused dining', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, title: 'Dos Toros Taqueria', category: 'Casual', description: 'Mexican-style burritos and tacos', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, title: 'Del Frisco\'s Grille', category: 'Dining', description: 'Classic American grill dining', image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop' },
  { id: 7, title: 'Dig Inn', category: 'Healthy', description: 'Seasonal farm-to-table meals', image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=2070&auto=format&fit=crop' },
  { id: 8, title: 'Daily Provisions', category: 'Bakery', description: 'Bakery and café essentials', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop' },
];

const CATEGORIES = ['Dining', 'Market', 'Casual', 'Healthy', 'Bakery'];

const FoodDrink = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredItems = useMemo(() => {
    return FOOD_DATA.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory ? item.category === activeCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-luxury-black min-h-screen">
      <HeroSection 
        title="Kiss" 
        subtitle="Chef's" 
        backgroundImage="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
      />

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-8">
            <UtensilsCrossed size={32} />
          </div>
          <p className="text-luxury-white/60 text-lg md:text-2xl max-w-3xl leading-relaxed font-serif italic">
            "Brookfield Place offers refined dining, casual eateries, and waterfront experiences that redefine the Manhattan culinary landscape."
          </p>
          <button className="mt-10 px-10 py-4 border border-gold text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-luxury-black transition-all duration-500">
            See Full Map
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <FilterSidebar 
            categories={CATEGORIES} 
            activeCategory={activeCategory}
            onSearch={setSearchQuery}
            onCategoryChange={setActiveCategory}
            onClear={() => setActiveCategory(null)}
          />
          
          <div className="flex-1">
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
               {filteredItems.map(item => (
                 <Card key={item.id} {...item} />
               ))}
             </div>
             {filteredItems.length === 0 && (
               <div className="py-20 text-center text-luxury-white/20">
                 <p className="text-xl uppercase tracking-widest">No results match your search.</p>
               </div>
             )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FoodDrink;
