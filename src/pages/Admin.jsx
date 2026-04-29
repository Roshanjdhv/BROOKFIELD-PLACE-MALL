import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Briefcase, Handshake, ChevronRight, RefreshCw, LogOut } from 'lucide-react';

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [sponsorships, setSponsorships] = useState([]);
  const [leasing, setLeasing] = useState([]);
  const [general, setGeneral] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: b } = await supabase.from('event_bookings').select('*').order('created_at', { ascending: false });
      const { data: s } = await supabase.from('sponsorship_leads').select('*').order('created_at', { ascending: false });
      const { data: l } = await supabase.from('leasing_inquiries').select('*').order('created_at', { ascending: false });
      const { data: g } = await supabase.from('general_inquiries').select('*').order('created_at', { ascending: false });
      
      setBookings(b || []);
      setSponsorships(s || []);
      setLeasing(l || []);
      setGeneral(g || []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const stats = [
    { label: 'Event Bookings', count: bookings.length, icon: Users, tab: 'bookings' },
    { label: 'Sponsorship Leads', count: sponsorships.length, icon: Handshake, tab: 'sponsorships' },
    { label: 'Leasing Inquiries', count: leasing.length, icon: Briefcase, tab: 'leasing' },
    { label: 'General Inquiries', count: general.length, icon: RefreshCw, tab: 'general' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-luxury-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-luxury-black border-r border-luxury-white/10 p-6 flex flex-col">
        <div className="flex items-center space-x-2 mb-12">
          <div className="w-8 h-8 border border-gold flex items-center justify-center">
            <span className="text-gold font-bold text-sm">B</span>
          </div>
          <span className="font-bold tracking-widest text-xs">ADMIN PANEL</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-gold text-luxury-black' : 'hover:bg-luxury-white/5'}`}
          >
            <LayoutDashboard size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Dashboard</span>
          </button>
          
          <div className="pt-6 pb-2 px-4 text-[10px] text-luxury-white/30 uppercase tracking-[0.2em] font-bold">Inquiries</div>
          {stats.map(s => (
            <button 
              key={s.tab}
              onClick={() => setActiveTab(s.tab)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${activeTab === s.tab ? 'bg-gold/10 text-gold border border-gold/20' : 'hover:bg-luxury-white/5'}`}
            >
              <div className="flex items-center space-x-3">
                <s.icon size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">{s.label.split(' ')[0]}</span>
              </div>
              <span className="bg-luxury-white/10 px-2 py-0.5 rounded text-[10px]">{s.count}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={() => window.location.href = '/'}
          className="mt-auto flex items-center space-x-3 px-4 py-3 text-luxury-white/40 hover:text-luxury-white transition-colors"
        >
          <LogOut size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Exit Admin</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <header className="h-20 border-b border-luxury-white/10 flex items-center justify-between px-10 bg-luxury-black/50 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-xl font-bold uppercase tracking-[0.2em]">
            {activeTab === 'dashboard' ? 'Overview' : activeTab.replace('s', '').toUpperCase()}
          </h1>
          <button 
            onClick={fetchData}
            className="p-2 hover:bg-luxury-white/5 rounded-full transition-colors"
            title="Refresh Data"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </header>

        <main className="p-10">
          {activeTab === 'dashboard' ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-luxury-white/5 border border-luxury-white/10 rounded-2xl hover:border-gold/30 transition-all cursor-pointer group"
                    onClick={() => setActiveTab(s.tab)}
                  >
                    <s.icon className="text-gold mb-4 group-hover:scale-110 transition-transform" size={32} strokeWidth={1.5} />
                    <div className="text-3xl font-bold mb-1">{s.count}</div>
                    <div className="text-luxury-white/40 text-[10px] uppercase tracking-widest font-bold">{s.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-luxury-white/5 border border-luxury-white/10 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-luxury-white/10 flex items-center justify-between">
                  <h2 className="font-bold uppercase tracking-widest text-xs">Recent Submissions</h2>
                </div>
                <div className="divide-y divide-luxury-white/10">
                  {bookings.slice(0, 5).map((b, i) => (
                    <div key={b.id} className="p-6 flex items-center justify-between hover:bg-luxury-white/5 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold font-bold">E</div>
                        <div>
                          <div className="font-bold text-sm">{b.name}</div>
                          <div className="text-luxury-white/40 text-[10px] uppercase">{b.company} • {new Date(b.created_at).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-luxury-white/20" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-luxury-white/5 border border-luxury-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-luxury-white/5 border-b border-luxury-white/10 text-[10px] uppercase tracking-[0.2em] text-luxury-white/40">
                    <th className="px-6 py-4">Source</th>
                    <th className="px-6 py-4">Details</th>
                    <th className="px-6 py-4">Requirements</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-luxury-white/10">
                  {activeTab === 'bookings' && bookings.map(b => (
                    <tr key={b.id} className="hover:bg-luxury-white/5 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="font-bold">{b.name}</div>
                        <div className="text-[10px] text-luxury-white/40">{b.email}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold font-bold text-xs uppercase">{b.event_type}</div>
                        <div className="text-xs">{b.company}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-xs text-luxury-white/60 max-w-xs">{b.message || 'No specific requirements'}</div>
                        <div className="text-gold text-[10px] mt-1">Budget: {b.budget}</div>
                      </td>
                      <td className="px-6 py-6 text-[10px] text-luxury-white/30">
                        {new Date(b.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {activeTab === 'sponsorships' && sponsorships.map(s => (
                    <tr key={s.id} className="hover:bg-luxury-white/5 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="font-bold">{s.brand_name}</div>
                        <div className="text-[10px] text-luxury-white/40">{s.email}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold font-bold text-xs uppercase">{s.campaign_type}</div>
                        <div className="text-xs">{s.contact_person}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold text-[10px] mt-1">Budget: {s.budget}</div>
                      </td>
                      <td className="px-6 py-6 text-[10px] text-luxury-white/30">
                        {new Date(s.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {activeTab === 'leasing' && leasing.map(l => (
                    <tr key={l.id} className="hover:bg-luxury-white/5 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="font-bold">{l.brand_name}</div>
                        <div className="text-[10px] text-luxury-white/40">{l.category}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold font-bold text-xs uppercase">{l.space_required} SF</div>
                        <div className="text-xs">Timeline: {l.timeline}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold text-[10px] mt-1">Budget: {l.budget || 'Premium'}</div>
                      </td>
                      <td className="px-6 py-6 text-[10px] text-luxury-white/30">
                        {new Date(l.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {activeTab === 'general' && general.map(g => (
                    <tr key={g.id} className="hover:bg-luxury-white/5 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="font-bold">{g.name}</div>
                        <div className="text-[10px] text-luxury-white/40">{g.email}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-gold font-bold text-xs uppercase">{g.subject}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="text-xs text-luxury-white/60 max-w-xs">{g.message}</div>
                      </td>
                      <td className="px-6 py-6 text-[10px] text-luxury-white/30">
                        {new Date(g.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {(activeTab === 'bookings' ? bookings : activeTab === 'sponsorships' ? sponsorships : activeTab === 'leasing' ? leasing : general).length === 0 && (
                <div className="py-20 text-center text-luxury-white/20">
                  <p className="text-sm uppercase tracking-widest">No inquiries found in this category.</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
