import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const PrivacyPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="privacy" />
      <div className="max-w-3xl mx-auto px-6 py-20 prose prose-invert">
        <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
        
        <h3 className="text-xl font-bold mb-4">Data Collection</h3>
        <p className="text-gray-400 mb-6">We collect only the essential data required to operate the automation service: your email address for account management and encrypted credentials for the third-party sites you wish to automate.</p>

        <h3 className="text-xl font-bold mb-4">Credential Storage</h3>
        <p className="text-gray-400 mb-6">Casino login credentials are encrypted using AES-256 before being stored in our database. We cannot view your passwords in plain text.</p>

        <h3 className="text-xl font-bold mb-4">No Third-Party Sharing</h3>
        <p className="text-gray-400 mb-6">We do not sell, trade, or transfer your personally identifiable information to outside parties.</p>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};