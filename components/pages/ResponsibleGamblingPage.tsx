import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';
import { HeartPulse, Ban, Phone } from 'lucide-react';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const ResponsibleGamblingPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="responsible-gambling" />
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-display font-bold mb-8 text-red-500">Responsible Gambling</h1>
        
        <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl mb-10 flex gap-4">
            <HeartPulse className="text-red-500 shrink-0" size={32} />
            <div>
                <h3 className="font-bold text-lg mb-2">Gambling is not a way to make money</h3>
                <p className="text-gray-400 text-sm">SlotBot is a tool for automation, but the underlying activity involves risk. Never gamble with money you cannot afford to lose.</p>
            </div>
        </div>

        <h3 className="text-2xl font-bold mb-6">Signs of Problem Gambling</h3>
        <ul className="space-y-4 mb-10 text-gray-400">
            <li className="flex gap-3"><Ban size={20} /> Chasing losses</li>
            <li className="flex gap-3"><Ban size={20} /> Borrowing money to gamble</li>
            <li className="flex gap-3"><Ban size={20} /> Gambling affecting your personal relationships</li>
        </ul>

        <h3 className="text-2xl font-bold mb-6">Get Help</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="https://www.gamblinghelponline.org.au/" target="_blank" rel="noreferrer" className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors">
                <h4 className="font-bold text-neon-blue mb-2">Gambling Help Online</h4>
                <p className="text-sm text-gray-400">Free, confidential support 24/7.</p>
            </a>
            <div className="glass-panel p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-2 text-neon-green font-bold">
                    <Phone size={18} /> 1800 858 858
                </div>
                <p className="text-sm text-gray-400">National Gambling Helpline (AU)</p>
            </div>
        </div>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};