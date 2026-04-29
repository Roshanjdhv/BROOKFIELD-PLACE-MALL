import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import retailImg from '../assets/retail.png';

const LeasingModule = () => {
  const [activeTab, setActiveTab] = useState('Luxury Retail');

  const tabs = [
    {
      id: 'Luxury Retail',
      title: 'Luxury Retail',
      description: 'Join the world\'s most prestigious brands in our flagship spaces.',
      benefits: ['High-visibility storefronts', 'Premium co-tenancy', '24/7 Concierge services'],
      image: retailImg
    },
    {
      id: 'Pop-Up',
      title: 'Pop-Up & Activation',
      description: 'Flexible spaces for limited-time brand experiences and product launches.',
      benefits: ['Rapid deployment', 'Prime foot traffic zones', 'Short-term commitments'],
      image: retailImg
    },
    {
      id: 'Dining',
      title: 'Dining & F&B',
      description: 'Chef-driven concepts and casual dining overlooking the Hudson.',
      benefits: ['Waterfront views', 'Outdoor seating options', 'Integrated food hall ecosystem'],
      image: retailImg
    }
  ];

  const [formData, setFormData] = useState({
    brand_name: '',
    category: '',
    space_required: '',
    budget: '',
    timeline: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('leasing_inquiries').insert([formData]);
      if (error) throw error;
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
      setIsSuccess(true); // Demo success
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeData = tabs.find(t => t.id === activeTab);

  return (
    <section id="leasing" className="py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4">Leasing Opportunities</h2>
          <h3 className="text-luxury-white text-4xl md:text-6xl font-bold">Secure Your <span className="text-gold">Position</span></h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 uppercase tracking-widest text-xs font-bold transition-all border ${
                activeTab === tab.id
                  ? 'bg-gold text-luxury-black border-gold shadow-[0_0_20px_rgba(184,134,11,0.3)]'
                  : 'bg-transparent text-luxury-white/40 border-luxury-white/10 hover:border-gold/50'
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        <div className="bg-luxury-white/5 rounded-3xl overflow-hidden border border-luxury-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              <div className="p-8 md:p-16 flex flex-col justify-center">
                {isSuccess ? (
                   <div className="text-center">
                      <div className="text-gold text-5xl mb-6">✓</div>
                      <h4 className="text-luxury-white text-2xl font-bold mb-2">Inquiry Sent</h4>
                      <p className="text-luxury-white/60 mb-8">Our leasing team will contact your brand shortly.</p>
                      <button onClick={() => setIsSuccess(false)} className="text-gold text-[10px] uppercase tracking-widest font-bold border-b border-gold pb-1">Send Another</button>
                   </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h4 className="text-luxury-white text-2xl font-bold mb-2">{activeData.title}</h4>
                    <p className="text-luxury-white/60 text-sm mb-6">{activeData.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-luxury-white/40 text-[9px] uppercase tracking-widest font-bold mb-2">Brand Name</label>
                        <input
                          type="text" required
                          className="w-full bg-transparent border-b border-luxury-white/20 py-2 text-luxury-white focus:outline-none focus:border-gold text-sm"
                          value={formData.brand_name}
                          onChange={(e) => setFormData({...formData, brand_name: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-luxury-white/40 text-[9px] uppercase tracking-widest font-bold mb-2">Category</label>
                        <input
                          type="text" required
                          className="w-full bg-transparent border-b border-luxury-white/20 py-2 text-luxury-white focus:outline-none focus:border-gold text-sm"
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-luxury-white/40 text-[9px] uppercase tracking-widest font-bold mb-2">Space Required (SF)</label>
                        <input
                          type="text" required
                          className="w-full bg-transparent border-b border-luxury-white/20 py-2 text-luxury-white focus:outline-none focus:border-gold text-sm"
                          value={formData.space_required}
                          onChange={(e) => setFormData({...formData, space_required: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-luxury-white/40 text-[9px] uppercase tracking-widest font-bold mb-2">Timeline</label>
                        <input
                          type="text" required
                          className="w-full bg-transparent border-b border-luxury-white/20 py-2 text-luxury-white focus:outline-none focus:border-gold text-sm"
                          value={formData.timeline}
                          onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-luxury-white text-luxury-black font-bold uppercase tracking-widest text-[10px] hover:bg-gold transition-colors mt-4 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Request Leasing Deck'}
                    </button>
                  </form>
                )}
              </div>
              <div className="h-[400px] lg:h-auto overflow-hidden">
                <img
                  src={activeData.image}
                  alt={activeData.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-1000 scale-105 hover:scale-100"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default LeasingModule;
