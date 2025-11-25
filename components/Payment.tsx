import React, { useEffect, useState, useRef } from 'react';
import { ChevronLeft, CheckCircle, AlertTriangle, RefreshCw, ShieldAlert } from 'lucide-react';
import { Button } from './Button';

interface PaymentProps {
  onBack: () => void;
}

export const Payment: React.FC<PaymentProps> = ({ onBack }) => {
  const CONTAINER_ID = "paypal-container-844HTSTC2GUSA";
  // NOTE: Removed crossorigin attribute and loading dynamically to prevent "Bootstrap Error: Can not read window host"
  const SDK_URL = "https://www.paypal.com/sdk/js?client-id=BAAoOOdyemZxKC6vfQ75zywPKwHE1iCwHHipkfR5cRnngAZz8IgnSloePa54kXBX6QsyqTF-eUZ_T0RlBg&components=hosted-buttons&disable-funding=venmo&currency=AUD";
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const initialized = useRef(false);

  const getSafeErrorMessage = (err: any): string => {
    if (!err) return "Unknown error occurred.";
    if (typeof err === 'string') return err;
    if (err instanceof Error) return err.message;
    
    const message = err.message || err.error_description || err.details;
    if (message) return String(message);

    try {
      const json = JSON.stringify(err);
      if (json === '{}' || json === '[]') return String(err);
      return json; 
    } catch {
      return "Payment System Error (Unreadable)";
    }
  };

  const renderButton = async () => {
    try {
      const paypal = (window as any).paypal;
      if (!paypal || !paypal.HostedButtons) {
        throw new Error("PayPal SDK loaded but components are missing.");
      }

      // Clear container just in case
      const container = document.getElementById(CONTAINER_ID);
      if (container) container.innerHTML = '';

      const button = paypal.HostedButtons({
        hostedButtonId: "844HTSTC2GUSA",
      });

      await button.render(`#${CONTAINER_ID}`);
      setLoading(false);

    } catch (err: any) {
      console.warn("PayPal Render Error:", err);
      const msg = getSafeErrorMessage(err);
      
      // Filter out non-fatal warnings
      if (msg.includes("paylater_ineligible") || msg.includes("ncps_standalone")) {
        if (document.getElementById(CONTAINER_ID)?.hasChildNodes()) {
          setLoading(false);
          return;
        }
      }
      
      setError(msg);
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    initialized.current = true;
    setError(null);
    setLoading(true);

    const loadScriptAndRender = () => {
      // Check if script is already present
      const existingScript = document.querySelector(`script[src^="https://www.paypal.com/sdk/js"]`);
      
      if (existingScript) {
        // If script exists, check if loaded
        if ((window as any).paypal) {
          renderButton();
        } else {
          existingScript.addEventListener('load', renderButton);
        }
        return;
      }

      // Inject Script Dynamically
      const script = document.createElement('script');
      script.src = SDK_URL;
      script.async = true;
      // CRITICAL: Do NOT set crossOrigin="anonymous" to avoid "Bootstrap Error: Can not read window host"
      
      script.onload = () => {
        if (isMounted) renderButton();
      };
      
      script.onerror = () => {
        if (isMounted) {
          setError("Failed to load secure payment gateway. Please check your connection.");
          setLoading(false);
        }
      };

      document.body.appendChild(script);
    };

    // Tiny timeout to ensure DOM ID is ready
    setTimeout(loadScriptAndRender, 100);

    return () => {
      isMounted = false;
      // Cleanup DOM
      const c = document.getElementById(CONTAINER_ID);
      if (c) c.innerHTML = '';
      
      // Note: We deliberately do NOT remove the script tag to prevent 
      // repeated network requests if the user navigates back and forth quickly.
    };
  }, [retryCount]);

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-lg relative z-10">
        <button onClick={onBack} className="text-gray-400 hover:text-white flex items-center gap-2 mb-8 transition-colors">
          <ChevronLeft size={20} /> Back
        </button>

        <div className="glass-panel p-8 rounded-2xl border-t border-white/10 shadow-2xl text-center">
          <div className="w-16 h-16 bg-neon-green/20 text-neon-green rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} />
          </div>
          
          <h2 className="text-3xl font-display font-bold text-white mb-2">
            Complete Registration
          </h2>
          <p className="text-gray-400 mb-8">
            Secure your license key and instant access to SlotBot Core.
          </p>

          <div className="bg-white/5 rounded-xl p-6 mb-8 text-left">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-300">SlotBot Premium License</span>
              <span className="text-white font-bold">$29.00 / mo</span>
            </div>
            <div className="border-t border-white/10 pt-4 text-xs text-gray-500">
              Includes 154+ sites support, Auto-Withdraw, and Gemini AI Strategy Engine.
            </div>
          </div>

          <div className="min-h-[160px] flex flex-col items-center justify-center relative w-full">
             <div id={CONTAINER_ID} className="z-20 w-full flex justify-center"></div>
             
             {loading && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-dark-card/90 backdrop-blur-sm rounded-lg h-full">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-blue"></div>
                    <span className="text-xs text-gray-400">Loading Secure Gateway...</span>
                  </div>
                </div>
             )}

             {error && !loading && (
              <div className="flex flex-col items-center gap-4 w-full mt-2 animate-in fade-in zoom-in duration-300">
                <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200 text-sm flex items-start gap-3 w-full text-left">
                  <ShieldAlert size={18} className="shrink-0 mt-0.5 text-red-400" />
                  <div className="break-words w-full">
                    <span className="font-semibold block mb-1">Integration Error</span>
                    <span className="opacity-80 leading-tight block">{error}</span>
                  </div>
                </div>
                <Button onClick={() => setRetryCount(prev => prev + 1)} variant="secondary" className="h-10 text-sm w-full">
                  <RefreshCw size={16} className="mr-2" /> Retry Connection
                </Button>
              </div>
            )}
          </div>
          
          <p className="mt-6 text-xs text-gray-500 flex items-center justify-center gap-1">
             <span className="w-2 h-2 rounded-full bg-green-500"></span>
             Secure payment processed by PayPal. Encrypted transaction.
          </p>
        </div>
      </div>
    </div>
  );
};