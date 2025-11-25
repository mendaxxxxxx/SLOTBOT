import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { ViewState } from '../../types';
import { Copy } from 'lucide-react';

interface PageProps {
  onNavigate: (view: ViewState) => void;
}

export const ApiAccessPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white pt-20">
      <Navbar onNavigate={onNavigate} currentView="api" />
      
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-display font-bold mb-6">Developer <span className="text-neon-cyan">API</span></h1>
        <p className="text-gray-400 text-lg mb-12">
            Build your own dashboard or integrate SlotBot data into your applications.
        </p>

        <div className="space-y-8">
            <section>
                <h3 className="text-xl font-bold mb-4">Authentication</h3>
                <div className="bg-black/50 border border-dark-border rounded-lg p-6 font-mono text-sm text-gray-300">
                    <p className="mb-4 text-gray-500">// Headers</p>
                    <p>Authorization: Bearer <span className="text-neon-purple">YOUR_API_KEY</span></p>
                    <p>Content-Type: application/json</p>
                </div>
            </section>

            <section>
                <h3 className="text-xl font-bold mb-4">Endpoints</h3>
                
                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">GET</span>
                        <code className="bg-white/5 px-2 py-1 rounded">/v1/casinos/status</code>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">Get status and daily bonus availability for all supported sites.</p>
                </div>

                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold">POST</span>
                        <code className="bg-white/5 px-2 py-1 rounded">/v1/bot/start</code>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">Trigger a collection run for a specific casino ID.</p>
                </div>

                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold">GET</span>
                        <code className="bg-white/5 px-2 py-1 rounded">/v1/stats/rtp</code>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">Retrieve real-time RTP data for a specific game slug.</p>
                </div>
            </section>
        </div>
      </div>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
};