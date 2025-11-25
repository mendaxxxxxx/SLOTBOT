import React, { useState, useEffect } from 'react';
import { ViewState } from './types';
import { LandingPage } from './components/LandingPage';
import { Auth } from './components/Auth';
import { Payment } from './components/Payment';
import { FeaturesPage } from './components/pages/FeaturesPage';
import { SupportedCasinosPage } from './components/pages/SupportedCasinosPage';
import { PricingPage } from './components/pages/PricingPage';
import { ApiAccessPage } from './components/pages/ApiAccessPage';
import { TermsPage } from './components/pages/TermsPage';
import { PrivacyPage } from './components/pages/PrivacyPage';
import { ResponsibleGamblingPage } from './components/pages/ResponsibleGamblingPage';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  
  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handlePaymentRedirect = () => {
    window.location.href = "https://www.paypal.com/ncp/payment/844HTSTC2GUSA";
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-neon-purple selection:text-white">
      {view === 'landing' && (
        <LandingPage onNavigate={setView} />
      )}
      
      {view === 'login' && (
        <Auth 
          mode="login" 
          onSuccess={handlePaymentRedirect} 
          onBack={() => setView('landing')} 
          onSwitchMode={() => setView('signup')}
          onForgotPassword={() => setView('forgot-password')}
        />
      )}

      {view === 'signup' && (
        <Auth 
          mode="signup" 
          onSuccess={handlePaymentRedirect} 
          onBack={() => setView('landing')} 
          onSwitchMode={() => setView('login')}
        />
      )}

      {view === 'forgot-password' && (
        <Auth
          mode="forgot-password"
          onSuccess={() => setView('login')}
          onBack={() => setView('login')}
          onSwitchMode={() => setView('signup')}
        />
      )}

      {view === 'payment' && (
        <Payment onBack={() => setView('landing')} />
      )}

      {/* New Pages */}
      {view === 'features' && <FeaturesPage onNavigate={setView} />}
      {view === 'casinos' && <SupportedCasinosPage onNavigate={setView} />}
      {view === 'pricing' && <PricingPage onNavigate={setView} />}
      {view === 'api' && <ApiAccessPage onNavigate={setView} />}
      {view === 'terms' && <TermsPage onNavigate={setView} />}
      {view === 'privacy' && <PrivacyPage onNavigate={setView} />}
      {view === 'responsible-gambling' && <ResponsibleGamblingPage onNavigate={setView} />}
    </div>
  );
};

export default App;