import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { BrainCircuit, X, Send, LoaderCircle, Leaf } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm your AgriLink AI assistant. How can I help you with your farm today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const windowRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen && windowRef.current) {
      gsap.fromTo(windowRef.current, 
        { opacity: 0, y: 20, scale: 0.95, transformOrigin: "bottom right" }, 
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(1.2)' }
      );
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMessage }]
        })
      });

      if (!response.ok) throw new Error('Failed to fetch response');
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'model', content: data.text }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      
      {/* Floating Action Button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 ${
          isOpen ? 'bg-red-500 hover:bg-red-600 rotate-90' : 'bg-forest hover:bg-forest/90 hover:scale-105'
        }`}
      >
        {isOpen ? <X size={24} /> : <BrainCircuit size={28} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          ref={windowRef}
          className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(26,46,26,0.3)] border border-forest/10 flex flex-col overflow-hidden"
          style={{ height: '500px', maxHeight: 'calc(100vh - 120px)' }}
        >
          {/* Header */}
          <div className="bg-forest p-4 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <BrainCircuit size={18} className="text-gold" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base leading-tight">AgriLink AI</h3>
                <p className="text-[10px] text-white/60 font-mono tracking-widest uppercase">Expert Assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white p-1">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-mist" style={{ scrollbarWidth: 'thin' }}>
            <div className="text-center text-xs text-charcoal/40 my-2 bg-white/50 py-1 px-3 rounded-full mx-auto w-fit">
              Ask about crops, market prices, or farming advice
            </div>
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-forest text-white rounded-br-sm' 
                    : 'bg-white border border-forest/10 text-charcoal shadow-sm rounded-bl-sm'
                }`}>
                  {msg.role === 'model' && (
                     <div className="flex items-center gap-1.5 mb-1">
                       <Leaf size={10} className="text-sage" />
                       <span className="text-[9px] font-bold text-sage uppercase tracking-widest">AgriLink AI</span>
                     </div>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-forest/10 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-sage rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-sage rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                    <span className="w-1.5 h-1.5 bg-sage rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-forest/5 shrink-0">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 bg-mist border border-forest/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-xl bg-gold text-forest flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gold/90 transition-colors shrink-0"
              >
                {isLoading ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
