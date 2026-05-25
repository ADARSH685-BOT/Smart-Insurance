import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, X, Send, ShieldAlert, Sparkles, User } from 'lucide-react';

export default function ChatWidget() {
  const { state, dispatch } = useApp();
  const { chat } = state;
  
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chat, isOpen, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // 1. Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: userMsg });
    setInputMessage('');

    // 2. Trigger typing indicator
    setIsTyping(true);

    // 3. Generate bot response based on keywords
    setTimeout(() => {
      let botResponseText = '';
      const query = text.toLowerCase();

      if (query.includes('claim') || query.includes('track')) {
        botResponseText = "To track active claims, navigate to the 'Claims' portal. The system is synchronized in real-time. If you filed a claim, it will show a detailed lifecycle tracker.";
      } else if (query.includes('pay') || query.includes('premium') || query.includes('due') || query.includes('billing')) {
        botResponseText = "Premium balances and payment details are listed in the 'Pay Premium' panel. You can trigger an instant secure escrow checkout using Card, UPI, or Netbanking options.";
      } else if (query.includes('policy') || query.includes('buy') || query.includes('compare')) {
        botResponseText = "You can browse all 12 premier protection policies across Health, Life, Vehicle, and Home categories in the 'Buy / Compare Insurance' portal. Select up to 3 for side-by-side matching.";
      } else if (query.includes('agent') || query.includes('talk') || query.includes('human')) {
        botResponseText = "I have dispatched an alert to our VIP Concierge Division. A private relationship advisor will connect with you on your registered secure phone line shortly.";
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        botResponseText = "Welcome back to AuraTrust Wealth Support. I am your concierge advisor. How can I assist you with your premium safeguards or claims today?";
      } else {
        botResponseText = "Thank you for contacting AuraTrust Support. Your query regarding '" + text + "' has been logged in our elite service desk. Is there anything else I can guide you through?";
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setIsTyping(false);
      dispatch({ type: 'ADD_CHAT_MESSAGE', payload: botMsg });
    }, 1500);
  };

  const handleFAQClick = (faq) => {
    handleSendMessage(faq);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-sans no-print">
      {/* Floating Chat Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-navy rounded-full shadow-[0_4px_30px_rgba(245,166,35,0.45)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border border-gold-light"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
        </button>
      )}

      {/* Expanded Chat Pane */}
      {isOpen && (
        <div className="glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl w-[350px] sm:w-[400px] h-[500px] shadow-2xl flex flex-col overflow-hidden animate-scale-up">
          {/* Header */}
          <div className="bg-navy px-4 py-3 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <div>
                <h4 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-sans">AuraTrust Concierge</h4>
                <p className="text-[10px] text-slate-400">Autonomous Wealth Protection Bot</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors duration-150"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#050D1C]/25">
            {chat.map((msg) => {
              const isBot = msg.sender === 'bot';

              return (
                <div key={msg.id} className={`flex gap-2.5 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}>
                  {/* Avatar bubble */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    isBot ? 'bg-gold/10 border border-gold/30 text-gold' : 'bg-navy border border-slate-700 text-slate-200'
                  }`}>
                    {isBot ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message bubble */}
                  <div>
                    <div className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                      isBot 
                        ? 'bg-navy/70 border-slate-700/60 text-slate-200 rounded-tl-none' 
                        : 'bg-gold border-gold text-navy font-medium rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 block px-1 text-right">{msg.time}</span>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-2.5 max-w-[80%] mr-auto">
                <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center text-xs shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div className="bg-navy/60 border border-slate-800/80 p-3 rounded-xl rounded-tl-none flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Options */}
          <div className="p-3 border-t border-slate-800 bg-navy/60 flex flex-wrap gap-2">
            <button
              onClick={() => handleFAQClick("Track Claim")}
              className="text-[10px] font-bold uppercase tracking-wider bg-navy border border-slate-700 hover:border-gold text-slate-300 hover:text-gold px-2.5 py-1.5 rounded-lg transition-all"
            >
              📋 Track Claim
            </button>
            <button
              onClick={() => handleFAQClick("Pay Premium")}
              className="text-[10px] font-bold uppercase tracking-wider bg-navy border border-slate-700 hover:border-gold text-slate-300 hover:text-gold px-2.5 py-1.5 rounded-lg transition-all"
            >
              💳 Pay Premium
            </button>
            <button
              onClick={() => handleFAQClick("Policy Details")}
              className="text-[10px] font-bold uppercase tracking-wider bg-navy border border-slate-700 hover:border-gold text-slate-300 hover:text-gold px-2.5 py-1.5 rounded-lg transition-all"
            >
              🛡️ Policy Details
            </button>
            <button
              onClick={() => handleFAQClick("Talk to Agent")}
              className="text-[10px] font-bold uppercase tracking-wider bg-navy border border-slate-700 hover:border-gold text-slate-300 hover:text-gold px-2.5 py-1.5 rounded-lg transition-all"
            >
              👤 Talk to Agent
            </button>
          </div>

          {/* Text Input Footer */}
          <div className="p-3 border-t border-slate-800 bg-[#050D1C] flex gap-2">
            <input
              type="text"
              placeholder="Ask anything..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
              disabled={isTyping}
              className="flex-1 bg-navy-light/40 border border-slate-700/60 rounded-xl px-4 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold/50"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              disabled={!inputMessage.trim() || isTyping}
              className="p-2.5 bg-gold hover:bg-gold-light disabled:opacity-30 disabled:hover:bg-gold text-navy rounded-xl flex items-center justify-center transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
