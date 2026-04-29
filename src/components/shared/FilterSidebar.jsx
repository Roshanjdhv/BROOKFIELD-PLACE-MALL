import { Search, ChevronDown, X } from 'lucide-react';

const FilterSidebar = ({ categories, onSearch, onCategoryChange, activeCategory, onClear }) => {
  return (
    <aside className="w-full lg:w-64 space-y-8">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-white/30" size={18} />
        <input 
          type="text" 
          placeholder="Search..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-lg py-3 pl-10 pr-4 text-sm text-luxury-white focus:outline-none focus:border-gold/50 transition-all"
        />
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-luxury-white text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-40">Categories</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all flex items-center justify-between group ${
                activeCategory === cat 
                  ? 'bg-gold text-luxury-black font-bold' 
                  : 'text-luxury-white/60 hover:bg-luxury-white/5'
              }`}
            >
              {cat}
              {activeCategory === cat && <X size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-luxury-white text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-40">Sort By</h4>
        <div className="relative">
          <select className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-lg py-3 px-4 text-sm text-luxury-white appearance-none focus:outline-none focus:border-gold/50">
            <option>Most Relevant</option>
            <option>Alphabetical</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-white/30" size={16} />
        </div>
      </div>

      {activeCategory && (
        <button 
          onClick={onClear}
          className="w-full text-center text-gold text-[10px] uppercase tracking-widest font-bold py-2 border-b border-gold/20 hover:border-gold transition-all"
        >
          Clear Filters
        </button>
      )}
    </aside>
  );
};

export default FilterSidebar;
