/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Vote, 
  UserPlus, 
  FileText, 
  Send, 
  MapPin, 
  ExternalLink, 
  HelpCircle,
  Clock,
  ShieldCheck,
  Building2,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { OFFICIAL_RESOURCES } from "./logic";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export default function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! I am your AI Elections Assistant. I can help you with voting procedures, registration steps, and required documents for Indian elections. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleChat = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      });

      const data = await response.json();
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting to the service. Please check your internet or try again later.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { label: "How to Vote", icon: <Vote size={18} />, query: "How to vote?" },
    { label: "First-Time Voter", icon: <UserPlus size={18} />, query: "First-time voter steps" },
    { label: "Required Documents", icon: <FileText size={18} />, query: "Which documents are required for voting?" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50 shadow-sm shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shrink-0">
              <Vote size={24} />
            </div>
            <div className="min-w-0">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-slate-800 truncate">Bharat Vote <span className="text-indigo-600">Assistant</span></h1>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium uppercase tracking-wider truncate">India Elections 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-semibold text-slate-600 uppercase">Online</span>
            </div>
            <span className="hidden lg:inline text-[10px] text-slate-400 font-medium italic">Powered by Google Gemini</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-6 p-4 md:p-6 overflow-x-hidden">
        {/* Left Column: Chat */}
        <div className="lg:w-[420px] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden shrink-0 h-[550px] lg:h-[calc(100vh-160px)]">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
            <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
              <HelpCircle className="w-4 h-4 text-indigo-500" />
              AI Support Desktop
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-bold">GEMINI 2.5</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-slate-50/30">
            <AnimatePresence mode="popLayout">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[90%] rounded-2xl p-3 shadow-sm ${
                    m.sender === "user" 
                      ? "bg-indigo-600 text-white rounded-tr-none shadow-indigo-100" 
                      : "bg-white border border-slate-100 rounded-tl-none text-slate-700"
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                    <div className={`text-[9px] mt-1.5 font-mono opacity-60 ${m.sender === "user" ? "text-right" : "text-left"}`}>
                      {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl p-3 rounded-tl-none shadow-sm">
                    <div className="flex gap-1 items-center h-4">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-3 grid grid-cols-2 gap-2 border-t border-slate-100 bg-white">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleChat(action.query)}
                className="px-2 py-2 text-[10px] font-bold bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all uppercase tracking-tight flex items-center justify-center gap-1 hover:shadow-md active:scale-95"
              >
                {action.icon}
                <span className="truncate">{action.label}</span>
              </button>
            ))}
          </div>

          <div className="p-4 bg-white border-t border-slate-100 shrink-0">
            <form onSubmit={(e) => { e.preventDefault(); handleChat(query); }} className="relative flex items-center">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask your query..."
                className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={isLoading || !query.trim()}
                className="absolute right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md active:scale-90"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Information Hub */}
        <div className="flex-1 flex flex-col gap-6 lg:overflow-y-auto lg:pr-2 custom-scrollbar">
          {/* Map Area */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[300px] lg:min-h-0 lg:flex-1 overflow-hidden shrink-0 lg:shrink">
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                Nearest Polling Station
              </h3>
              <span className="text-[10px] uppercase font-bold text-slate-400 hidden sm:inline">Tamil Nadu Region</span>
            </div>
            <div className="flex-1 relative bg-slate-200 min-h-[250px]">
              <iframe 
                title="Map"
                width="100%" 
                height="100%" 
                frameBorder="0" 
                style={{ border: 0, filter: "grayscale(0.1) contrast(1.05)" }} 
                src="https://www.google.com/maps?q=Tamil%20Nadu%20polling%20station&output=embed" 
                allowFullScreen>
              </iframe>
            </div>
          </div>

          {/* Stats and Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 shrink-0 pb-4 lg:pb-0">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Election Resources</h4>
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                  <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                </div>
              </div>
              <ul className="space-y-2">
                {Object.entries(OFFICIAL_RESOURCES).map(([key, res], idx) => (
                  <li key={key}>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 group transition-colors border border-transparent hover:border-slate-100"
                    >
                      <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 transition-colors uppercase tracking-tight truncate mr-2">{res.title}</span>
                      <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-indigo-400 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-indigo-600 p-5 rounded-2xl text-white shadow-lg relative overflow-hidden flex flex-col justify-center min-h-[140px]">
              <div className="relative z-10">
                <h4 className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1 items-center flex gap-1">
                  <ShieldCheck size={12} /> Verification Alert
                </h4>
                <p className="text-lg font-bold leading-tight mb-3">Voter Service Portal is now live for Phase 2 registration.</p>
                <div className="flex items-center gap-3">
                  <button className="bg-white text-indigo-700 px-4 py-1.5 rounded-lg text-xs font-black shadow-md hover:bg-indigo-50 transition-colors active:scale-95">
                    REGISTER NOW
                  </button>
                  <span className="text-[10px] font-medium text-white/70 italic hidden sm:inline">Check EPIC status</span>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 text-center sm:text-left">
        <div className="flex flex-wrap justify-center sm:justify-start items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Lok Sabha 2024</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Tamil Nadu Polling</span>
          </div>
        </div>
        <div className="max-w-md">
          <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
            "This application integrates Google Gemini API for AI-powered responses and Google Maps for location-based services."
          </p>
        </div>
      </footer>
    </div>
  );
}
