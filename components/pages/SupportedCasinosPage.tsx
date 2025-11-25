import React, { useState } from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';
import { Search, CheckCircle, AlertTriangle } from 'lucide-react';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

const CASINOS = [
    { name: 'Fair Go', status: 'operational', region: 'AU', bonus: '$5 Chip' },
    { name: 'Ignition', status: 'operational', region: 'Global', bonus: '$10 Daily' },
    { name: 'Stake', status: 'operational', region: 'Global', bonus: 'Daily Reload' },
    { name: 'Joe Fortune', status: 'operational', region: 'AU', bonus: '25 Spins' },
    { name: 'Roobet', status: 'operational', region: 'Global', bonus: 'Rakeback' },
    { name: 'BitStarz', status: 'operational', region: 'Global', bonus: '20 Spins' },
    { name: 'Uptown Pokies', status: 'maintenance', region: 'AU', bonus: '$10 Chip' },
    { name: 'PlayAmo', status: 'operational', region: 'EU', bonus: 'Weekly' },
    { name: '7Bit', status: 'operational', region: 'Global', bonus: 'Daily Cashback' },
    { name: 'Wild Card City', status: 'operational', region: 'AU', bonus: 'Mystery' },
    { name: 'King Johnnie', status: 'operational', region: 'AU', bonus: 'Spins' },
    { name: 'Ozwin', status: 'operational', region: 'AU', bonus: 'Daily' },
    { name: 'Hell Spin', status: 'operational', region: 'Global', bonus: 'Reload' },
    { name: 'Bizzo', status: 'operational', region: 'Global', bonus: 'Spins' },
    { name: 'National Casino', status: 'operational', region: 'Global', bonus: 'Cashback' },
];

export const SupportedCasinosPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');

  const filtered = CASINOS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="casinos" />
      
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold mb-4">Supported <span className="text-neon-green">Nodes</span></h1>
          <p className="text-gray-400">Live status of all 154+ connected casino integrations.</p>
        </div>

        <div className="relative max-w-xl mx-auto mb-16">
            <input 
                type="text" 
                placeholder="Search casino name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-black/50 border border-dark-border rounded-lg px-6 py-4 pl-12 text-white focus:outline-none focus:border-neon-green transition-colors"
            />
            <Search className="absolute left-4 top-4.5 text-gray-500" size={20} />
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
            <div className="grid grid-cols-12 bg-black/40 p-4 text-xs uppercase text-gray-500 font-bold tracking-wider">
                <div className="col-span-4">Casino Name</div>
                <div className="col-span-2 text-center">Region</div>
                <div className="col-span-3">Avg. Daily Bonus</div>
                <div className="col-span-3 text-right">Status</div>
            </div>
            
            <div className="divide-y divide-white/5">
                {filtered.map((casino, idx) => (
                    <div key={idx} className="grid grid-cols-12 p-4 items-center hover:bg-white/5 transition-colors">
                        <div className="col-span-4 font-bold font-display">{casino.name}</div>
                        <div className="col-span-2 text-center text-xs text-gray-400 bg-white/5 rounded py-1 mx-2">{casino.region}</div>
                        <div className="col-span-3 text-neon-purple text-sm">{casino.bonus}</div>
                        <div className="col-span-3 flex justify-end">
                            {casino.status === 'operational' ? (
                                <span className="flex items-center gap-2 text-neon-green text-xs font-bold uppercase">
                                    <CheckCircle size={14} /> Online
                                </span>
                            ) : (
                                <span className="flex items-center gap-2 text-yellow-500 text-xs font-bold uppercase">
                                    <AlertTriangle size={14} /> Maintenance
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {filtered.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                    No casinos found matching "{search}". Request a new integration via API.
                </div>
            )}
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-500">
            * Plus 139 more supported sites. Sign up to view the full list.
        </div>
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
};