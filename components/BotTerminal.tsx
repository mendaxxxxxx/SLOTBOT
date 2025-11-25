import React, { useState, useRef, useEffect } from 'react';
import { generateStrategyAdvice } from '../services/geminiService';
import { ChatMessage, ChatState } from '../types';
import { Terminal, Send, Cpu } from 'lucide-react';

export const BotTerminal: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: `> SYSTEM_START: PROCESS_ID #90210
> LOADING MODULES...
> - NETWORK_V4..... [OK]
> - GEO_MASK....... [OK] (AUS_SYD_VPN_04)
> - RTP_ANALYZER... [OK]
> CONNECTING TO NODE [THE_KRAKEN_CASINO]... ESTABLISHED
> CONNECTING TO NODE [FAIR_GO]... ESTABLISHED
> CONNECTING TO NODE [IGNITION]... ESTABLISHED` 
    },
    { 
      role: 'model', 
      text: `> SCANNING FOR DAILY BONUSES [154 SITES]...
> [FAIR_GO]........ NO BONUS
> [IGNITION]....... FOUND: $5.00 FREE CHIP
> [JOE_FORTUNE].... FOUND: 25 FREE SPINS
> [ROLLING_SLOTS].. NO BONUS
> [STAKE_AUS]...... FOUND: $1.00 DAILY
> 
> OPTIMIZING ROUTE...
> EXECUTING CLAIM ON [IGNITION]... SUCCESS ($5.00)` 
    },
    { 
      role: 'model', 
      text: `> BALANCE: $5.00 AUD
> WAGER REQ: x20 ($100.00)
> STRATEGY: LOW_VOLATILITY_GRIND
> GAME: "CAESAR'S_EMPIRE" (RTP 97.5%)
> 
> AUTO_PLAYING...
> ... SPINS 1-10:   -$0.80 (DEAD SPINS)
> ... SPINS 11-25:  +$2.50 (3x KINGS)
> ... SPINS 26-50:  -$1.20
> ... SPINS 51-100: +$18.50 (FEATURE TRIGGERED: 10 FREE GAMES)
> ... SPINS 101-120: -$4.00
> ... SPINS 121-150: +$1.20 (SCATTER PAY)
> ... SPINS 151-200: -$2.10
> 
> WAGER PROGRESS: 100%
> WAGER REQUIREMENT MET ($100.00 PLAYED).
> WITHDRAWABLE BALANCE: $19.10` 
    },
    { 
      role: 'model', 
      text: `> AGGREGATING FUNDS...
> COMBINING WITH [JOE_FORTUNE] WINNINGS ($31.60)
> COMBINING WITH [STAKE_AUS] BALANCE ($10.50)
> TOTAL WALLET: $61.20
> THRESHOLD ($50.00) REACHED.
> 
> INITIATING WITHDRAWAL...
> PROTOCOL: NPP (NEW PAYMENTS PLATFORM)
> METHOD: PayID (Osko)
> DESTINATION: +614*****892 (Mobile)
> LOOKUP: "J. DOE" (VERIFIED)
> 
> TRANSFERRING FUNDS...` 
    },
    { 
      role: 'model', 
      text: `> STATUS: PENDING...
> STATUS: BANK_ACKNOWLEDGED
> STATUS: CLEARING
> STATUS: COMPLETED.
> REF_ID: PID_99283711
> TIMESTAMP: 2024-05-21 04:22:18 UTC
> 
> BATCH COMPLETE. PROFIT SECURED.` 
    },
    { 
      role: 'model', 
      text: 'SLOTBOT SYSTEM IDLE. Ready for user query.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<ChatState>(ChatState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || status === ChatState.LOADING) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setStatus(ChatState.LOADING);

    const response = await generateStrategyAdvice(userText);

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setStatus(ChatState.SUCCESS);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="rounded-xl overflow-hidden border border-dark-border bg-dark-card shadow-2xl shadow-neon-blue/10">
        {/* Terminal Header */}
        <div className="bg-gray-900 px-4 py-3 border-b border-dark-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
            <Cpu size={14} className="text-neon-cyan animate-pulse" />
            V.2.5.0-STABLE :: NET_ACTIVE
          </div>
        </div>

        {/* Live Metrics Row (Decorative) */}
        <div className="grid grid-cols-3 gap-px bg-dark-border text-center">
          <div className="bg-dark-card py-2">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Daily APY</div>
            <div className="text-neon-green font-mono text-sm">+12.4%</div>
          </div>
          <div className="bg-dark-card py-2">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Bonuses Claimed</div>
            <div className="text-neon-purple font-mono text-sm">842</div>
          </div>
          <div className="bg-dark-card py-2">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Success Rate</div>
            <div className="text-neon-blue font-mono text-sm">98.2%</div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="h-96 overflow-y-auto p-6 font-mono text-sm space-y-4 bg-opacity-50 bg-black scrollbar-thin scrollbar-thumb-neon-purple/20 scrollbar-track-transparent">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] rounded-lg p-3 whitespace-pre-wrap ${
                msg.role === 'user' 
                  ? 'bg-neon-blue/10 border border-neon-blue/30 text-neon-blue' 
                  : 'bg-gray-800/50 border border-gray-700 text-gray-300'
              }`}>
                <div className="flex items-center gap-2 mb-1 opacity-50 text-xs">
                  {msg.role === 'model' ? <Terminal size={12} /> : null}
                  <span>{msg.role === 'model' ? 'SLOTBOT_CORE' : 'YOU'}</span>
                </div>
                {msg.text}
              </div>
            </div>
          ))}
          {status === ChatState.LOADING && (
             <div className="flex justify-start">
               <div className="bg-gray-800/50 border border-gray-700 text-gray-400 rounded-lg p-3 animate-pulse">
                 Running simulation...
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-4 bg-gray-900 border-t border-dark-border flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI strategy: 'Is it better to bet low on high variance?'"
            className="flex-1 bg-black border border-gray-700 rounded-md px-4 py-2 text-white font-mono text-sm focus:outline-none focus:border-neon-purple transition-colors"
          />
          <button 
            type="submit"
            disabled={status === ChatState.LOADING}
            className="bg-neon-purple hover:bg-purple-600 text-white px-4 py-2 rounded-md disabled:opacity-50 flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};