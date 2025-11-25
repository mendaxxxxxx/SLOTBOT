import React from 'react';
import { Github, Twitter, MessageCircle } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black border-t border-dark-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-display font-bold text-white mb-4">SLOTBOT</h3>
            <p className="text-gray-500 max-w-sm">
              Automating the edge. The world's first AI-driven casino bonus collector and wagering strategist.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><MessageCircle size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => onNavigate('features')} className="hover:text-neon-cyan transition-colors">Features</button></li>
              <li><button onClick={() => onNavigate('casinos')} className="hover:text-neon-cyan transition-colors">Supported Casinos</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-neon-cyan transition-colors">Pricing</button></li>
              <li><button onClick={() => onNavigate('api')} className="hover:text-neon-cyan transition-colors">API Access</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => onNavigate('terms')} className="hover:text-neon-cyan transition-colors">Terms of Service</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-neon-cyan transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('responsible-gambling')} className="hover:text-neon-cyan transition-colors">Responsible Gambling</button></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-border pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2024 SlotBot Automation Inc. All rights reserved.</p>
          <p className="mt-4 md:mt-0 max-w-md text-right">
            Disclaimer: SlotBot is an automation tool. Gambling involves risk. Only wager what you can afford to lose. This tool does not guarantee profits.
          </p>
        </div>
      </div>
    </footer>
  );
};