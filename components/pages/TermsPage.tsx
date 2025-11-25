import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const TermsPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="terms" />
      <div className="max-w-3xl mx-auto px-6 py-20 prose prose-invert">
        <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
        <p className="text-gray-400 mb-8">Last Updated: May 2024</p>
        
        <h3 className="text-xl font-bold mb-4">1. Acceptance of Terms</h3>
        <p className="text-gray-400 mb-6">By accessing or using SlotBot ("the Service"), you agree to be bound by these Terms. If you do not agree, do not use the Service.</p>

        <h3 className="text-xl font-bold mb-4">2. Nature of Service</h3>
        <p className="text-gray-400 mb-6">SlotBot is an automation tool designed to assist with website interactions. It is not a gambling platform, casino, or financial institution. The user assumes all responsibility for how the tool is configured and used.</p>

        <h3 className="text-xl font-bold mb-4">3. User Responsibility</h3>
        <p className="text-gray-400 mb-6">You acknowledge that using automation software on third-party websites (casinos) may violate their Terms of Service. SlotBot is not liable for account bans, frozen funds, or lost deposits resulting from the use of this software.</p>

        <h3 className="text-xl font-bold mb-4">4. No Financial Advice</h3>
        <p className="text-gray-400 mb-6">Information provided by our AI, including "Positive EV" calculations, is for simulation purposes only. Gambling involves risk of loss.</p>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};