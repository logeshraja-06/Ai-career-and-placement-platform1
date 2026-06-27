import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Video, Code, BookOpen, LayoutDashboard, User, Shield, Briefcase, ArrowRight, CornerDownLeft } from 'lucide-react';

export default function CommandPalette({ isOpen, setIsOpen, setActivePage, isDarkMode }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const items = [
    { name: 'AI Resume Analyzer', desc: 'Scan and optimize ATS score', category: 'tools', page: 'resume-analyzer', icon: <FileText className="w-4 h-4 text-indigo-400" /> },
    { name: 'AI Mock Interview', desc: 'Realtime mock feedback and metrics', category: 'tools', page: 'mock-interview', icon: <Video className="w-4 h-4 text-purple-400" /> },
    { name: 'Coding Practice', desc: 'Solve coding challenges and compile', category: 'tools', page: 'coding-practice', icon: <Code className="w-4 h-4 text-sky-400" /> },
    { name: 'Company Preparation', desc: 'Specific FAANG preparation paths', category: 'tools', page: 'company-prep', icon: <BookOpen className="w-4 h-4 text-pink-400" /> },
    { name: 'Student Dashboard', desc: 'Check resume scores and tasks', category: 'portal', page: 'student-dashboard', icon: <LayoutDashboard className="w-4 h-4 text-indigo-400" /> },
    { name: 'Student Profile', desc: 'Manage skills, portfolio & resume', category: 'portal', page: 'student-profile', icon: <User className="w-4 h-4 text-emerald-400" /> },
    { name: 'Recruiter Portal', desc: 'View applicants, post jobs', category: 'portal', page: 'recruiter-portal', icon: <Briefcase className="w-4 h-4 text-amber-400" /> },
    { name: 'Admin Panel', desc: 'Manage users, reports and settings', category: 'portal', page: 'admin-dashboard', icon: <Shield className="w-4 h-4 text-rose-400" /> },
  ];

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.desc.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex].page);
      }
    }
  };

  const handleSelect = (page) => {
    setActivePage(page);
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden relative z-10 ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800/40">
              <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search tools, dashboards, features..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent text-sm focus:outline-none border-none text-slate-200 placeholder:text-slate-500"
              />
              <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-400 font-semibold px-2 py-0.5 rounded-lg flex-shrink-0">ESC</span>
            </div>

            {/* Results list */}
            <div className="max-h-72 overflow-y-auto p-2 custom-scrollbar">
              {filtered.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">No matching actions found.</div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => (
                    <button
                      key={item.name}
                      onClick={() => handleSelect(item.page)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full text-left flex items-center justify-between p-3 rounded-xl transition-all ${
                        selectedIndex === idx
                          ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
                          : 'bg-transparent text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedIndex === idx ? 'bg-indigo-500/20 text-white' : 'bg-slate-800/40'}`}>
                          {item.icon}
                        </div>
                        <div>
                          <div className={`text-xs font-semibold ${selectedIndex === idx ? 'text-slate-100' : 'text-slate-300'}`}>
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                        </div>
                      </div>

                      {selectedIndex === idx && (
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-500">
                          <span>Navigate</span>
                          <CornerDownLeft className="w-3 h-3 text-slate-400" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Shortcuts */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/40 border-t border-slate-800/40 text-[10px] text-slate-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><span className="border border-slate-700 bg-slate-800 px-1 rounded">↑↓</span> Move</span>
                <span className="flex items-center gap-1"><span className="border border-slate-700 bg-slate-800 px-1 rounded">Enter</span> Select</span>
              </div>
              <div>Quick Access Command Menu</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
