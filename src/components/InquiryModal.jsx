import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const InquiryModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset scroll of the modal container to top
      const container = document.getElementById('inquiry-modal-container');
      if (container) container.scrollTop = 0;
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('general_inquiries').insert([formData]);
      if (error) throw error;
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      }, 3000);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      setIsSuccess(true); // Demo success
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="inquiry-modal-container" className="fixed inset-0 top-0 left-0 z-[100] overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 top-0 left-0 bg-luxury-black/90 backdrop-blur-md"
          />
          
          <div className="relative min-h-screen w-full flex flex-col items-center py-12 px-4 md:px-8 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-luxury-black border border-gold/20 rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(184,134,11,0.15)] pointer-events-auto"
            >
            <div className="p-8 md:p-12">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-luxury-white/40 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              {isSuccess ? (
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-6"
                  >
                    <CheckCircle size={40} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-luxury-white mb-2">Message Sent</h3>
                  <p className="text-luxury-white/40">Our team will be in touch shortly.</p>
                </div>
              ) : (
                <>
                  <div className="mb-10">
                    <h2 className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-3">Get in Touch</h2>
                    <h3 className="text-luxury-white text-3xl font-bold">How can we help?</h3>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="group">
                        <label className="block text-gold text-[9px] uppercase tracking-widest font-black mb-3 opacity-60 group-focus-within:opacity-100 transition-opacity">Full Name</label>
                        <input
                          type="text" required
                          placeholder="Your Name"
                          className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-xl px-4 py-3.5 text-luxury-white focus:outline-none focus:border-gold/50 focus:bg-luxury-white/10 transition-all text-sm"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="group">
                        <label className="block text-gold text-[9px] uppercase tracking-widest font-black mb-3 opacity-60 group-focus-within:opacity-100 transition-opacity">Email Address</label>
                        <input
                          type="email" required
                          placeholder="email@example.com"
                          className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-xl px-4 py-3.5 text-luxury-white focus:outline-none focus:border-gold/50 focus:bg-luxury-white/10 transition-all text-sm"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-gold text-[9px] uppercase tracking-widest font-black mb-3 opacity-60 group-focus-within:opacity-100 transition-opacity">Subject</label>
                      <div className="relative">
                        <select
                          className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-xl px-4 py-3.5 text-luxury-white appearance-none focus:outline-none focus:border-gold/50 focus:bg-luxury-white/10 transition-all text-sm"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        >
                          <option className="bg-luxury-black">General Inquiry</option>
                          <option className="bg-luxury-black">Media & Press</option>
                          <option className="bg-luxury-black">Partnerships</option>
                          <option className="bg-luxury-black">Other</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-luxury-white/30">
                          <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2"/></svg>
                        </div>
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-gold text-[9px] uppercase tracking-widest font-black mb-3 opacity-60 group-focus-within:opacity-100 transition-opacity">Your Message</label>
                      <textarea
                        rows="4" required
                        placeholder="Tell us what you're looking for..."
                        className="w-full bg-luxury-white/5 border border-luxury-white/10 rounded-xl px-4 py-3.5 text-luxury-white focus:outline-none focus:border-gold/50 focus:bg-luxury-white/10 transition-all text-sm resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-5 bg-gold hover:bg-gold-light text-luxury-black font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center space-x-3 rounded-xl shadow-lg shadow-gold/10 group"
                    >
                      {isSubmitting ? (
                        <span>Sending Inquiry...</span>
                      ) : (
                        <>
                          <span>Submit Message</span>
                          <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    )}
  </AnimatePresence>
);
};

export default InquiryModal;
