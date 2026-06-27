import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, User, HelpCircle, FileText, Video } from 'lucide-react';

export default function AIChatbot({ isDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hi! I am your CareerForge AI Copilot. How can I help you forge your path today? You can ask about resume improvements, mock interview tactics, coding practice, or company pipelines.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const suggestions = [
    "How do I boost my ATS score?",
    "Tips for Google SDE interview",
    "How to practice coding here?",
    "What is the Recruiter Portal?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response after 1.5 seconds
    setTimeout(() => {
      let aiText = "I'm analyzing your query...";
      const query = text.toLowerCase();

      if (query.includes('ats') || query.includes('resume')) {
        aiText = "To boost your ATS score, upload your resume as a PDF in the 'AI Resume Analyzer' page. We scan it for matching skills, keyword density, grammar issues, and structural flow. Make sure to embed action verbs like 'engineered', 'spearheaded', or 'designed' and map keywords directly from the target job description.";
      } else if (query.includes('google') || query.includes('sde') || query.includes('interview')) {
        aiText = "Google interviews focus heavily on Data Structures, Algorithms, and System Design (for higher levels). You can go to the 'Company Prep' page, select 'Google', and browse common coding patterns. Also, try our 'Mock Interview' tool, selecting Google as company and SDE as role to simulate the coding & behavioral rounds.";
      } else if (query.includes('coding') || query.includes('practice') || query.includes('code')) {
        aiText = "You can practice core algorithm questions on our 'Coding Practice' dashboard. We have problems ranging from Easy to Hard with a built-in interactive editor, countdown timer, multiple test case configurations, and an active leaderboard to compare codes.";
      } else if (query.includes('recruiter') || query.includes('portal')) {
        aiText = "The 'Recruiter Portal' allows company hiring teams to post positions, review student lists sorted by ATS relevance scores, search candidates by skills (e.g., React, Python), inspect voice interview metrics, and send interview invitations directly.";
      } else {
        aiText = "That's an interesting question! On CareerForge AI, you can prep for placements using the AI Resume Analyzer, AI Mock Interviewer, and Coding Practice dashboard. Navigate to these tools using the Navbar drop-down or press Ctrl+K to search.";
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className={`w-96 rounded-2xl border shadow-2xl overflow-hidden flex flex-col h-[500px] ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-between text-white relative">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center relative">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-indigo-600"></span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">CareerForge Copilot</h4>
                  <p className="text-[10px] text-indigo-200">AI Placement Advisor</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-black/10 hover:bg-black/25 flex items-center justify-center transition-colors text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-3.5 custom-scrollbar bg-slate-950/20"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-[10px] font-bold ${
                    msg.sender === 'user' ? 'bg-indigo-600' : 'bg-purple-600'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : (isDarkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800') + ' rounded-tl-none border border-slate-800/20'
                  }`}>
                    {msg.text}
                    <span className={`block text-[9px] mt-1 text-right ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center text-white flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className={`p-3 rounded-2xl rounded-tl-none text-xs ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} flex items-center gap-1`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-slate-800/40 bg-slate-950/10">
                <div className="text-[10px] text-slate-400 font-semibold mb-1">Frequently Asked Questions:</div>
                <div className="flex flex-wrap gap-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSend(s)}
                      className={`text-[10px] py-1 px-2 rounded-lg border text-left transition-colors truncate max-w-full ${
                        isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message input */}
            <div className="p-3 border-t border-slate-800/40 flex gap-2 items-center bg-slate-950/20">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className={`flex-1 rounded-xl text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 border ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                }`}
              />
              <button
                onClick={() => handleSend()}
                className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex-shrink-0"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-xl shadow-indigo-500/20 text-white flex items-center justify-center relative cursor-pointer group"
          >
            <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-indigo-400 border border-slate-950 animate-pulse"></span>
            <div className="absolute inset-0 rounded-2xl bg-indigo-500 blur-sm opacity-40 -z-10 scale-105 group-hover:scale-110 transition-all"></div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
