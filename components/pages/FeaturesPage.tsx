import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';
import { Zap, Shield, Wallet, Clock, BarChart3, Bot, Terminal, Lock, Globe } from 'lucide-react';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const FeaturesPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="features" />
      
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            System <span className="gradient-text">Capabilities</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            SlotBot operates on a headless architecture, interacting directly with casino backend APIs to execute trades faster than humanly possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="glass-panel p-8 rounded-2xl border border-neon-purple/20">
                <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple mb-6">
                    <Terminal size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display mb-4">Core Engine</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                    Our proprietary Node.js engine manages concurrent sessions across 154 casinos. It utilizes puppeteer stealth plugins and residential proxies to mimic human behavior perfectly, ensuring 99.9% uptime and zero account flags.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-green rounded-full"></span>Headless Browser Automation</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-green rounded-full"></span>Anti-Fingerprinting Technology</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-green rounded-full"></span>Cloud-based execution (No local resources)</li>
                </ul>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl border border-neon-blue/20">
                <div className="w-12 h-12 bg-neon-blue/20 rounded-lg flex items-center justify-center text-neon-blue mb-6">
                    <BarChart3 size={24} />
                </div>
                <h3 className="text-2xl font-bold font-display mb-4">RTP Scanner</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                    We don't just guess. SlotBot scans game files in real-time to detect the current server-side RTP (Return to Player) settings. We only wager when the math is statistically optimized for a payout.
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-blue rounded-full"></span>Live RTP Feed</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-blue rounded-full"></span>Volatility Analysis</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-neon-blue rounded-full"></span>Seed Manipulation Detection</li>
                </ul>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-6 rounded-xl">
                <Shield className="text-neon-cyan mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">Bank-Grade Security</h4>
                <p className="text-gray-400 text-sm">256-bit encryption for all stored credentials. We never withdraw without 2FA confirmation.</p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
                <Globe className="text-neon-purple mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">Global Proxy Network</h4>
                <p className="text-gray-400 text-sm">Access geo-blocked casinos using our integrated network of 4G mobile proxies.</p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
                <Zap className="text-yellow-400 mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">Lightning Execution</h4>
                <p className="text-gray-400 text-sm">Claim limited-time bonus codes within milliseconds of their release.</p>
            </div>
        </div>
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
};