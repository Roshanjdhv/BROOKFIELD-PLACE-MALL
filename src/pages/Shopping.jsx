import { useState, useMemo } from 'react';
import HeroSection from '../components/shared/HeroSection';
import FilterSidebar from '../components/shared/FilterSidebar';
import Card from '../components/shared/Card';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const SHOPPING_DATA = [
  { id: 1, title: 'Louis Vuitton', category: 'Luxury', description: 'Luxury fashion house offering premium apparel and accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop' },
  { id: 2, title: 'Gucci', category: 'Luxury', description: 'Italian luxury brand known for bold fashion statements', image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop' },
  { id: 3, title: 'Nike', category: 'Tech', description: 'Performance sportswear and footwear brand', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, title: 'Lululemon', category: 'Lifestyle', description: 'Premium athletic and lifestyle apparel', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=2073&auto=format&fit=crop' },
  { id: 5, title: 'Tory Burch', category: 'Women', description: 'Elegant women\'s fashion and accessories', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop' },
  { id: 6, title: 'Zegna', category: 'Men', description: 'Italian luxury menswear brand', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop' },
  { id: 7, title: 'Omega', category: 'Luxury', description: 'Swiss luxury watchmaker', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop' },
  { id: 8, title: 'Madewell', category: 'Lifestyle', description: 'Casual denim-focused lifestyle brand', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop' },
  { id: 9, title: 'Apple Store', category: 'Tech', description: 'Technology and innovation hub', image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=1964&auto=format&fit=crop' },
  { id: 10, title: 'Sunglass Hut', category: 'Beauty', description: 'Designer eyewear retailer', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop' },
];

const CATEGORIES = ['Women', 'Men', 'Beauty', 'Tech', 'Lifestyle', 'Luxury'];

const Shopping = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredItems = useMemo(() => {
    return SHOPPING_DATA.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory ? item.category === activeCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-luxury-black min-h-screen">
      <HeroSection 
        title="Keepers" 
        subtitle="Finders" 
        backgroundImage="https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=2070&auto=format&fit=crop" 
      />

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-8">
            <ShoppingBag size={32} />
          </div>
          <p className="text-luxury-white/60 text-lg md:text-2xl max-w-3xl leading-relaxed font-serif italic">
            "Brookfield Place offers a curated mix of luxury, lifestyle, and global brands, creating a shopping experience that is as sophisticated as it is diverse."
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
                 <p className="text-xl uppercase tracking-widest">No brands match your search.</p>
               </div>
             )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shopping;
