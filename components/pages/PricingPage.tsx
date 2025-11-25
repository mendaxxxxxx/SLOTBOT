import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { Button } from '../Button';
import { ViewState } from '../../types';
import { Check } from 'lucide-react';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const PricingPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="pricing" />
      
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-display font-bold mb-6">Choose your <span className="gradient-text">License</span></h1>
          <p className="text-gray-400 text-lg">Stop gambling. Start investing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <div className="glass-panel p-8 rounded-2xl border border-white/5 relative">
                <h3 className="text-2xl font-bold font-display mb-2">Starter</h3>
                <div className="text-4xl font-bold mb-6">$0<span className="text-base font-normal text-gray-500">/mo</span></div>
                <p className="text-gray-400 mb-8 text-sm">Manual mode to test the waters.</p>
                <Button variant="outline" fullWidth onClick={() => onNavigate('signup')}>Create Account</Button>
                
                <ul className="mt-8 space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3"><Check size={16} className="text-gray-500" /> 1 Casino Connection</li>
                    <li className="flex gap-3"><Check size={16} className="text-gray-500" /> Manual Bonus Claiming</li>
                    <li className="flex gap-3"><Check size={16} className="text-gray-500" /> Basic RTP Stats</li>
                </ul>
            </div>

            {/* Pro - Featured */}
            <div className="glass-panel p-8 rounded-2xl border border-neon-purple relative transform md:-translate-y-4 shadow-2xl shadow-neon-purple/10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neon-purple text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">Most Popular</div>
                <h3 className="text-2xl font-bold font-display mb-2 text-neon-purple">Pro Automation</h3>
                <div className="text-4xl font-bold mb-6">$29<span className="text-base font-normal text-gray-500">/mo</span></div>
                <p className="text-gray-400 mb-8 text-sm">Full autopilot for passive income.</p>
                <Button onClick={() => window.location.href = "https://www.paypal.com/ncp/payment/844HTSTC2GUSA"} fullWidth>Get Access Now</Button>
                
                <ul className="mt-8 space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3"><Check size={16} className="text-neon-purple" /> Unlimited Casino Connections</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-purple" /> Auto-Claim Daily Bonuses</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-purple" /> AI Wagering Strategy</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-purple" /> Auto-Withdraw to Crypto/Bank</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-purple" /> Priority Support</li>
                </ul>
            </div>

            {/* Enterprise */}
            <div className="glass-panel p-8 rounded-2xl border border-white/5">
                <h3 className="text-2xl font-bold font-display mb-2">Syndicate</h3>
                <div className="text-4xl font-bold mb-6">$199<span className="text-base font-normal text-gray-500">/mo</span></div>
                <p className="text-gray-400 mb-8 text-sm">For multi-account operations.</p>
                <Button variant="outline" fullWidth onClick={() => onNavigate('signup')}>Contact Sales</Button>
                
                <ul className="mt-8 space-y-4 text-sm text-gray-300">
                    <li className="flex gap-3"><Check size={16} className="text-neon-cyan" /> Multi-Identity Management</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-cyan" /> Dedicated Residential IPs</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-cyan" /> API Access</li>
                    <li className="flex gap-3"><Check size={16} className="text-neon-cyan" /> White-label Reporting</li>
                </ul>
            </div>
        </div>
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
};