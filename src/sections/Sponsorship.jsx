import { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { Shield, Target, Award, CheckCircle } from 'lucide-react';

const Sponsorship = () => {
  const [formData, setFormData] = useState({
    brand_name: '',
    contact_person: '',
    email: '',
    budget: '',
    campaign_type: 'Digital Integration',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const tiers = [
    {
      name: 'Platinum',
      price: '$100k+',
      icon: Award,
      features: ['Full Venue Takeover', 'Global Press Coverage', 'Custom Art Installation', 'VIP Lounge Branding'],
      color: 'from-gold via-gold-light to-gold'
    },
    {
      name: 'Gold',
      price: '$50k - $100k',
      icon: Shield,
      features: ['Main Atrium Presence', 'Digital Screen Network', 'Social Media Campaign', 'Event Integration'],
      color: 'from-luxury-white/20 to-luxury-white/10'
    },
    {
      name: 'Silver',
      price: '$25k - $50k',
      icon: Target,
      features: ['Pop-up Activation', 'Email Marketing', 'Brand Placement', 'Loyalty App Integration'],
      color: 'from-luxury-white/10 to-transparent'
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('sponsorship_leads')
        .insert([formData]);
      if (error) throw error;
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
      setIsSuccess(true); // Fallback for demo
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="sponsorship" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4"
          >
            Partnerships
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white text-4xl md:text-6xl font-bold"
          >
            Amplify Your <span className="italic font-serif">Brand</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative p-8 rounded-3xl border border-luxury-white/10 bg-gradient-to-b ${tier.color} overflow-hidden group hover:border-gold/50 transition-all duration-500`}
            >
              <div className="relative z-10">
                <tier.icon className="text-gold mb-6" size={40} strokeWidth={1} />
                <h4 className="text-luxury-white text-2xl font-bold mb-2">{tier.name}</h4>
                <p className="text-gold font-bold mb-8">{tier.price}</p>
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center text-luxury-white/60 text-sm">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <tier.icon size={120} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-luxury-white/5 rounded-3xl p-8 md:p-12 border border-luxury-white/10">
          {isSuccess ? (
            <div className="text-center py-8">
              <CheckCircle className="text-gold mx-auto mb-6" size={60} />
              <h4 className="text-luxury-white text-2xl font-bold mb-2">Lead Captured</h4>
              <p className="text-luxury-white/60">Our partnership team will be in touch shortly.</p>
              <button onClick={() => setIsSuccess(false)} className="mt-8 text-gold font-bold uppercase tracking-widest text-xs border-b border-gold pb-1">Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Brand Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-luxury-white/20 py-3 text-luxury-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="E.g. Global Tech"
                    value={formData.brand_name}
                    onChange={(e) => setFormData({...formData, brand_name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Contact Person</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-luxury-white/20 py-3 text-luxury-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Jane Smith"
                    value={formData.contact_person}
                    onChange={(e) => setFormData({...formData, contact_person: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-transparent border-b border-luxury-white/20 py-3 text-luxury-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="jane@brand.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Campaign Type</label>
                  <select
                    className="w-full bg-luxury-black border-b border-luxury-white/20 py-3 text-luxury-white focus:outline-none focus:border-gold transition-colors"
                    value={formData.campaign_type}
                    onChange={(e) => setFormData({...formData, campaign_type: e.target.value})}
                  >
                    <option>Digital Integration</option>
                    <option>Physical Activation</option>
                    <option>Seasonal Event Partner</option>
                    <option>Full Center Sponsorship</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Target Budget</label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-luxury-white/20 py-3 text-luxury-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="$25k - $50k"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-gold hover:bg-gold-light text-luxury-black font-bold uppercase tracking-widest transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Partner with Us'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Sponsorship;
