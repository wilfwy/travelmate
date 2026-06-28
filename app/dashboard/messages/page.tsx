"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useMessageStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Send, Lock, Search, MoreHorizontal, MessageSquare } from "lucide-react";

export default function MessagesPage() {
  const { conversations, activeConversationId, setActiveConversation, sendMessage } = useMessageStore();
  const [inputText, setInputText] = useState("");

  const activeConv = conversations.find(c => c.id === activeConversationId);

  const handleSend = () => {
    if (!inputText.trim() || !activeConversationId) return;
    sendMessage(activeConversationId, inputText);
    setInputText("");
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] flex overflow-hidden h-screen">
        {/* Conversations List */}
        <div className="w-[320px] border-r border-border flex flex-col bg-surface/30">
          <header className="p-8 pb-4">
            <h1 className="font-display text-3xl font-bold tracking-tighter mb-6 gradient-text">Messages</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
              <input 
                type="text" 
                placeholder="Search..."
                className="input pl-10"
              />
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {conversations.map((conv) => (
              <motion.button
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.01, x: 4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setActiveConversation(conv.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all group ${
                  activeConversationId === conv.id 
                    ? "glass-card border-accent/30" 
                    : "glass-card-hoverable border-border"
                }`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 group-hover:border-accent/20 transition-all">
                    <span className="font-display text-lg font-bold text-accent/40">
                      {conv.participant.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="status-dot status-dot-online absolute bottom-0 right-0 border-2 border-background" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-bold truncate tracking-tight">{conv.participant.name}</span>
                    <span className="text-[8px] font-black text-text-muted uppercase tracking-widest">12:45</span>
                  </div>
                  <p className="text-[10px] text-text-muted truncate font-medium">
                    {conv.messages[conv.messages.length - 1]?.text}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chat View */}
        <div className="flex-1 flex flex-col bg-background relative">
          {activeConv ? (
            <>
              {/* Header */}
              <header className="h-20 border-b border-border px-8 flex items-center justify-between bg-surface/30 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-accent/20">
                    <span className="font-display text-lg font-bold text-accent/60">
                      {activeConv.participant.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-tight">{activeConv.participant.name}</div>
                    <div className="flex items-center gap-1.5 text-[9px] font-black text-match-green uppercase tracking-[0.2em]">
                      <div className="status-dot status-dot-online animate-pulse" /> Active now
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="badge badge-accent flex items-center gap-2">
                    <Lock size={10} /> Encrypted
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-text-muted hover:text-text-primary transition-colors"
                  >
                    <MoreHorizontal size={18} />
                  </motion.button>
                </div>
              </header>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                {activeConv.messages.map((msg, i) => {
                  const isMe = msg.senderId === 'me';
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[70%] space-y-2`}>
                        <div className={`p-4 rounded-[1.5rem] text-xs font-medium leading-relaxed ${
                          isMe 
                            ? "bg-accent/10 border border-accent/20 text-text-primary rounded-tr-none" 
                            : "glass-card border-border text-text-primary rounded-tl-none"
                        }`}>
                          {msg.text}
                        </div>
                        <div className={`text-[8px] font-black text-text-muted uppercase tracking-[0.2em] ${isMe ? "text-right" : "text-left"}`}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Input */}
              <footer className="p-8">
                <div className="glass p-1.5 rounded-2xl border-white/5 flex items-center gap-2 pr-2 hover:border-accent/20 transition-all">
                  <textarea
                    placeholder="Message..."
                    className="flex-1 bg-transparent border-none outline-none p-3 text-xs font-medium resize-none max-h-32 scrollbar-hide"
                    rows={1}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.93 }}
                    onClick={handleSend}
                    disabled={!inputText.trim()}
                    className="w-10 h-10 bg-accent text-background rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
                  >
                    <Send size={16} />
                  </motion.button>
                </div>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-b from-transparent to-surface/5">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mb-8 border border-accent/10"
              >
                <MessageSquare className="text-accent" size={32} />
              </motion.div>
              <h3 className="font-display text-3xl font-bold mb-4 tracking-tighter gradient-text">Your Network</h3>
              <p className="text-text-muted text-sm max-w-xs leading-relaxed font-medium">
                Connect with travel companions and start building your next itinerary.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
