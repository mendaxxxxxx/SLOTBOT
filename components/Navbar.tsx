import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  currentView: ViewState;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const isActive = (view: ViewState) => currentView === view ? "text-white" : "text-gray-400 hover:text-white";

  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 border-b-white/5 top-0">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => handleNav('landing')}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center font-bold font-display text-white">
            S
          </div>
          <span className="font-display font-bold text-xl tracking-tight">SLOTBOT</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button onClick={() => handleNav('features')} className={`${isActive('features')} transition-colors`}>Features</button>
          <button onClick={() => handleNav('casinos')} className={`${isActive('casinos')} transition-colors`}>Supported Casinos</button>
          <button onClick={() => handleNav('pricing')} className={`${isActive('pricing')} transition-colors`}>Pricing</button>
          <button onClick={() => handleNav('api')} className={`${isActive('api')} transition-colors`}>API</button>
          
          <div className="h-4 w-px bg-white/10 mx-2"></div>
          
          <Button variant="outline" onClick={() => handleNav('login')} className="h-9 px-4 text-xs uppercase tracking-wide">
            Login
          </Button>
          <Button onClick={() => handleNav('signup')} className="h-9 px-4 text-xs uppercase tracking-wide shadow-neon-purple/50">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-dark-bg border-b border-dark-border p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-5">
          <button onClick={() => handleNav('features')} className="text-gray-300 py-2 text-left">Features</button>
          <button onClick={() => handleNav('casinos')} className="text-gray-300 py-2 text-left">Supported Casinos</button>
          <button onClick={() => handleNav('pricing')} className="text-gray-300 py-2 text-left">Pricing</button>
          <button onClick={() => handleNav('api')} className="text-gray-300 py-2 text-left">API Access</button>
          <div className="border-t border-white/10 my-2"></div>
          <Button fullWidth onClick={() => handleNav('signup')}>Get Started</Button>
          <Button fullWidth variant="outline" onClick={() => handleNav('login')}>Login</Button>
        </div>
      )}
    </nav>
  );
};