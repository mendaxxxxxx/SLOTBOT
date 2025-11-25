import React from 'react';
import { Feature } from '../types';
import { Zap, Shield, Wallet, Clock, BarChart3, Bot } from 'lucide-react';

const features: Feature[] = [
  {
    title: "Auto-Daily Collection",
    description: "Connect 154+ casino accounts. SlotBot logs in daily, claims free spins, daily dollars, and login bonuses without you lifting a finger.",
    icon: <Clock className="text-neon-cyan" size={32} />
  },
  {
    title: "RTP Optimization",
    description: "Our AI scans thousands of slots to find the highest Return to Player (RTP) games currently paying out, ensuring statistically better odds.",
    icon: <BarChart3 className="text-neon-purple" size={32} />
  },
  {
    title: "Wager Requirement Bot",
    description: "Need to wager $500 to unlock that $20 bonus? The bot plays low-variance games automatically to clear playthrough requirements safely.",
    icon: <Bot className="text-neon-green" size={32} />
  },
  {
    title: "Instant Withdrawal",
    description: "Once a threshold is reached, SlotBot automatically requests a withdrawal to your crypto wallet or bank account immediately.",
    icon: <Wallet className="text-neon-blue" size={32} />
  },
  {
    title: "Variance Protection",
    description: "Set strict stop-loss and take-profit limits. The AI executes trades with cold calculation, eliminating emotional gambling mistakes.",
    icon: <Shield className="text-red-400" size={32} />
  },
  {
    title: "Multi-Accounting",
    description: "Manage multiple identities securely. Each account runs in an isolated container to prevent detection and bans.",
    icon: <Zap className="text-yellow-400" size={32} />
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-neon-purple/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-neon-blue/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Why <span className="gradient-text">Manual Play</span> is Dead
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Casinos rely on human error and emotion. SlotBot brings institutional-grade automation to your daily bonus routine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="glass-panel p-8 rounded-2xl hover:border-neon-purple/30 transition-colors duration-300 group">
              <div className="mb-6 p-3 bg-white/5 rounded-lg inline-block group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-display text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};