import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { ChevronLeft, Mail, CheckCircle, ArrowLeft } from 'lucide-react';

interface AuthProps {
  mode: 'login' | 'signup' | 'forgot-password';
  onSuccess: () => void;
  onBack: () => void;
  onSwitchMode: () => void;
  onForgotPassword?: () => void;
}

export const Auth: React.FC<AuthProps> = ({ mode, onSuccess, onBack, onSwitchMode, onForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  // Reset state when mode changes
  useEffect(() => {
    setResetSent(false);
    setEmail('');
    setPassword('');
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock authentication/api call
    setTimeout(() => {
      setIsLoading(false);
      if (mode === 'forgot-password') {
        setResetSent(true);
      } else {
        onSuccess();
      }
    }, 1500);
  };

  const getTitle = () => {
    if (mode === 'login') return 'Welcome Back';
    if (mode === 'signup') return 'Create Account';
    if (mode === 'forgot-password') return 'Reset Password';
  };

  const getDescription = () => {
    if (mode === 'login') return 'Login to access your bot dashboard.';
    if (mode === 'signup') return 'Start automating your casino income today.';
    if (mode === 'forgot-password') return 'Enter your email to receive reset instructions.';
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        <button onClick={onBack} className="text-gray-400 hover:text-white flex items-center gap-2 mb-8 transition-colors">
          <ChevronLeft size={20} /> {mode === 'forgot-password' ? 'Back to Login' : 'Back to Home'}
        </button>

        <div className="glass-panel p-8 rounded-2xl border-t border-white/10 shadow-2xl">
          
          {mode === 'forgot-password' && resetSent ? (
            <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 bg-neon-green/20 text-neon-green rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">Check your email</h2>
              <p className="text-gray-400 mb-8">
                We've sent password reset instructions to <span className="text-white font-medium">{email}</span>
              </p>
              <Button onClick={onBack} fullWidth>
                Return to Login
              </Button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-display font-bold text-white mb-2">
                {getTitle()}
              </h2>
              <p className="text-gray-400 mb-8">
                {getDescription()}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/50 border border-dark-border rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-neon-purple transition-colors"
                      placeholder="you@example.com"
                    />
                    <Mail className="absolute left-3 top-3.5 text-gray-500" size={18} />
                  </div>
                </div>

                {mode !== 'forgot-password' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">
                      <div className="flex justify-between">
                        <span>Password</span>
                        {mode === 'login' && onForgotPassword && (
                          <button 
                            type="button"
                            onClick={onForgotPassword}
                            className="text-xs text-neon-cyan hover:underline"
                          >
                            Forgot?
                          </button>
                        )}
                      </div>
                    </label>
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-black/50 border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                )}

                <Button type="submit" fullWidth className="mt-4" disabled={isLoading}>
                  {isLoading ? 'Processing...' : (
                    mode === 'login' ? 'Sign In' : 
                    mode === 'signup' ? 'Create Account' : 
                    'Send Reset Link'
                  )}
                </Button>
              </form>

              {mode !== 'forgot-password' && (
                <div className="mt-6 text-center text-sm text-gray-500">
                  {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                  <button onClick={onSwitchMode} className="text-neon-cyan hover:underline font-medium">
                    {mode === 'login' ? 'Sign Up' : 'Login'}
                  </button>
                </div>
              )}
              
              {mode === 'forgot-password' && (
                <div className="mt-6 text-center text-sm">
                   <button onClick={onBack} className="text-gray-500 hover:text-white flex items-center justify-center gap-2 mx-auto transition-colors">
                     <ArrowLeft size={14} /> Back to Login
                   </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};