import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Trash2, X, Send } from 'lucide-react';
import api from '../../../services/api';

export default function AIChatPanel({ topic, onClose }) {
  const storageKey = `ai_chat_topic_${topic.id}`;
  
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false); // Set to true when hitting backend API
  
  const messagesEndRef = useRef(null);

  // Sync with LocalStorage on dynamic topic shifts
  useEffect(() => {
    const savedChat = localStorage.getItem(storageKey);
    if (savedChat) {
      setMessages(JSON.parse(savedChat));
    } else {
      // Dynamic topic context greeting
      const initialGreeting = [
        {
          id: "welcome",
          sender: "ai",
          text: `Hello! I am your AI Study Guide for "${topic.name}". Ask me anything about this topic, code architectures, or concepts found in your resource files!`
        }
      ];
      setMessages(initialGreeting);
      localStorage.setItem(storageKey, JSON.stringify(initialGreeting));
    }
  }, [storageKey, topic.name]);

  // Smooth Auto-Scrolling Anchor Update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiTyping]);

  const handleSendMessage = async() => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: inputValue.trim()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
    setInputValue("");

    // --- CONNECT YOUR BACKEND ENDPOINT HERE ---
    
    setIsAiTyping(true);
    try {
       const res = await api.post(`/study/topics/${topic.id}/ai-topic-tutor/`, { 
        // study/topics/15/ai-topic-tutor/
          'Dout': userMessage.text, 
       });
       console.log('res-> ',res);
       
       const aiResponse = { id: Date.now().toString(), sender: "ai", text: res.data.data.answer };
       setMessages(prev => {
          const freshList = [...prev, aiResponse];
          localStorage.setItem(storageKey, JSON.stringify(freshList));
          return freshList;
       });
    } catch(err) { 
      console.error(err);
      console.error(err?.response);
      console.error(err?.response?.data);
     }
    finally { setIsAiTyping(false); }
    
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Delete your chat conversation history for this topic?")) {
      localStorage.removeItem(storageKey);
      const resetGreeting = [
        {
          id: "welcome",
          sender: "ai",
          text: `History cleared for "${topic.name}". Ask me a new question whenever you're ready!`
        }
      ];
      setMessages(resetGreeting);
    }
  };

  return (
    <div className="fixed top-0 right-0 w-full sm:w-[420px] md:w-[450px] h-full bg-slate-900 border-l border-slate-800 shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-200">
      
      {/* Panel Top Title Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white truncate">AI Topic Assistant</h3>
            <p className="text-[11px] text-slate-400 truncate">{topic.name}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 shrink-0">
          <button 
            onClick={handleClearHistory}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition"
            title="Clear Chat Log Storage"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Message Output Terminal Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/30 custom-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
          >
            <span className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider mb-1 px-1">
              {msg.sender === 'user' ? 'You' : 'AI Assistant'}
            </span>
            <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/10' 
                : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {/* Dynamic Typing Mock Indicator Row */}
        {isAiTyping && (
          <div className="mr-auto max-w-[85%] flex flex-col items-start">
            <span className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider mb-1 px-1">AI Assistant</span>
            <div className="p-3 rounded-2xl text-xs bg-slate-900 text-slate-400 border border-slate-800 rounded-tl-none animate-pulse">
              AI is reviewing topic material...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Box Bar */}
      <div className="p-3 border-t border-slate-800 bg-slate-950">
        <div className="flex gap-2 bg-slate-900 rounded-xl border border-slate-800 p-1.5 focus-within:border-indigo-500/50 transition">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about this lesson..."
            className="flex-1 bg-transparent border-none outline-none text-xs text-slate-100 px-2 placeholder-slate-500"
          />
          <button 
            onClick={handleSendMessage}
            className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shrink-0 flex items-center justify-center"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}
