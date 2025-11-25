import React from 'react';
import { Features } from './Features';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { BotTerminal } from './BotTerminal';
import { Button } from './Button';
import { PlayCircle, TrendingUp, DollarSign, ChevronRight } from 'lucide-react';
import { ViewState } from '../types';

interface LandingPageProps {
  onNavigate: (view: ViewState) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <>
      <Navbar onNavigate={onNavigate} currentView="landing" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-cyan text-xs font-medium mb-8 animate-pulse-slow">
            <span className="w-2 h-2 rounded-full bg-neon-green" />
            V2.5 Now Live: Improved RTP Logic
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
            Turn Daily Bonuses into <br />
            <span className="gradient-text">Real Passive Income</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            SlotBot automates the collection of free daily currencies from 154+ online casinos and plays them using AI-optimized strategies to meet withdrawal requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button onClick={() => onNavigate('signup')} className="h-14 px-8 text-lg w-full sm:w-auto">
              Start Automating <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto">
              <PlayCircle className="mr-2" size={20} /> Watch Video
            </Button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/5 py-8 bg-black/20 backdrop-blur-sm">
            <div>
              <div className="text-3xl font-display font-bold text-white mb-1">$4.2M+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">User Withdrawals</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-white mb-1">12,500+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Active Bots</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-white mb-1">154</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Supported Sites</div>
            </div>
            <div>
              <div className="text-3xl font-display font-bold text-white mb-1">24/7</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                 Talk to the <span className="text-neon-purple">Algorithm</span>
               </h2>
               <p className="text-gray-400 text-lg mb-8">
                 SlotBot isn't just a script; it's a sophisticated AI that understands probability, volatility, and EV (Expected Value). 
                 <br /><br />
                 Test our strategy engine right now. Ask it how it handles high-variance slots or wager requirements.
               </p>
               
               <div className="space-y-4">
                 <div className="flex items-start gap-4">
                   <div className="p-2 bg-neon-purple/20 rounded-lg text-neon-purple">
                     <TrendingUp size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-white">Positive EV Only</h4>
                     <p className="text-sm text-gray-500">The bot only plays when the math is in your favor.</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="p-2 bg-neon-blue/20 rounded-lg text-neon-blue">
                     <DollarSign size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-white">Bankroll Management</h4>
                     <p className="text-sm text-gray-500">Automatic sizing of bets relative to your balance to prevent bust-outs.</p>
                   </div>
                 </div>
               </div>
             </div>
             
             {/* Terminal Component */}
             <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-blue rounded-xl blur opacity-20"></div>
                <BotTerminal />
             </div>
           </div>
        </div>
      </section>

      {/* Features Grid */}
      <div id="features">
        <Features />
      </div>

      {/* CTA Section */}
      <section className="py-24 px-6" id="pricing">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-b from-gray-900 to-black border border-dark-border rounded-3xl p-12 md:p-20 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 p-32 bg-neon-blue/10 blur-[100px] rounded-full pointer-events-none"></div>
           
           <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 relative z-10">
             Ready to automate your earnings?
           </h2>
           <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto relative z-10">
             Join thousands of users who have turned their daily casino logins into a consistent revenue stream.
           </p>
           <div className="relative z-10">
             <Button 
                onClick={() => window.location.href = "https://www.paypal.com/ncp/payment/844HTSTC2GUSA"} 
                className="h-16 px-10 text-xl shadow-2xl shadow-neon-purple/30 mx-auto"
             >
               Get Access Now - $29/mo
             </Button>
             <p className="mt-4 text-sm text-gray-500">7-day money back guarantee. Cancel anytime.</p>
           </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
};