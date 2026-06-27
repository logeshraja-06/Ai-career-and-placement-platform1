import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search, Bell, Moon, Sun, ChevronDown, User, BookOpen, FileText, Video, Code, Shield, Briefcase, LayoutDashboard, LogOut } from 'lucide-react';

export default function Navbar({
  activePage,
  setActivePage,
  isDarkMode,
  setIsDarkMode,
  userRole,
  setUserRole,
  isLoggedIn,
  setIsLoggedIn,
  setSearchOpen,
  notifications,
  setNotifications,
  unreadCount,
  setUnreadCount
}) {
  const [suiteOpen, setSuiteOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('student');
    setActivePage('landing');
    setProfileOpen(false);
  };

  const handleNavClick = (page) => {
    setActivePage(page);
    setSuiteOpen(false);
    setProfileOpen(false);
    setNotifOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${
      isDarkMode ? 'glass-morphic-nav text-slate-100' : 'glass-morphic-nav-light text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('landing')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-indigo-500 blur-sm opacity-40 scale-105 animate-pulse-slow"></div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
                CareerForge
              </span>
              <span className="text-xs font-semibold px-1.5 py-0.5 ml-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                AI
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => handleNavClick('landing')}
              className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                activePage === 'landing' ? 'text-indigo-400' : 'hover:text-indigo-400'
              }`}
            >
              Home
              {activePage === 'landing' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {/* AI Career Suite Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSuiteOpen(!suiteOpen)}
                onMouseEnter={() => setSuiteOpen(true)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                  ['resume-analyzer', 'mock-interview', 'coding-practice', 'company-prep'].includes(activePage)
                    ? 'text-indigo-400' : 'hover:text-indigo-400'
                }`}
              >
                AI Suite
                <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {suiteOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseLeave={() => setSuiteOpen(false)}
                    className={`absolute left-0 mt-2 w-64 rounded-2xl p-2 shadow-2xl border ${
                      isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-800'
                    }`}
                  >
                    <button
                      onClick={() => handleNavClick('resume-analyzer')}
                      className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-indigo-500/10 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">AI Resume Analyzer</div>
                        <div className="text-[10px] text-slate-400">Score ATS & fix keywords</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleNavClick('mock-interview')}
                      className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-purple-500/10 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <Video className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">AI Mock Interview</div>
                        <div className="text-[10px] text-slate-400">Video, audio & live insights</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleNavClick('coding-practice')}
                      className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-sky-500/10 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                        <Code className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Coding Practice</div>
                        <div className="text-[10px] text-slate-400">Real-time compiler simulation</div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleNavClick('company-prep')}
                      className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-pink-500/10 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Company Prep</div>
                        <div className="text-[10px] text-slate-400">FAANG & top corporate sheets</div>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Dashboard/Role views */}
            {isLoggedIn && (
              <>
                <button
                  onClick={() => handleNavClick('student-dashboard')}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    activePage === 'student-dashboard' ? 'text-indigo-400' : 'hover:text-indigo-400'
                  }`}
                >
                  Dashboard
                  {activePage === 'student-dashboard' && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {userRole === 'recruiter' && (
                  <button
                    onClick={() => handleNavClick('recruiter-portal')}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      activePage === 'recruiter-portal' ? 'text-indigo-400' : 'hover:text-indigo-400'
                    }`}
                  >
                    Recruiter Portal
                    {activePage === 'recruiter-portal' && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                )}

                {userRole === 'admin' && (
                  <button
                    onClick={() => handleNavClick('admin-dashboard')}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      activePage === 'admin-dashboard' ? 'text-indigo-400' : 'hover:text-indigo-400'
                    }`}
                  >
                    Admin Panel
                    {activePage === 'admin-dashboard' && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                )}
              </>
            )}

            <a
              href="#pricing"
              onClick={() => handleNavClick('landing')}
              className="px-3 py-2 text-sm font-medium hover:text-indigo-400 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#about"
              onClick={() => handleNavClick('landing')}
              className="px-3 py-2 text-sm font-medium hover:text-indigo-400 transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => handleNavClick('landing')}
              className="px-3 py-2 text-sm font-medium hover:text-indigo-400 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-3">
            {/* Command Palette Launcher */}
            <button
              onClick={() => setSearchOpen(true)}
              className={`p-2 rounded-xl border transition-all flex items-center gap-2 group ${
                isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                : 'bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900'
              }`}
            >
              <Search className="w-4 h-4 group-hover:scale-105 transition-transform" />
              <kbd className="hidden sm:inline-flex items-center text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400">
                Ctrl K
              </kbd>
            </button>

            {/* Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-amber-400'
                : 'bg-slate-100 border-slate-200 hover:border-slate-300 text-purple-600'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Drawer Toggle */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative p-2 rounded-xl border transition-all ${
                  isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                  : 'bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-600'
                }`}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white ring-2 ring-slate-950 animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className={`absolute right-0 mt-2 w-80 rounded-2xl p-4 shadow-2xl border ${
                      isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <h4 className="font-semibold text-sm">Notifications</h4>
                      <button onClick={markAllRead} className="text-xs text-indigo-400 hover:underline">
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-60 overflow-y-auto mt-2 space-y-2.5 custom-scrollbar">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-center text-slate-400 py-6">No new notifications</p>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-2.5 rounded-xl border transition-colors ${
                              notif.read ? 'bg-transparent border-transparent' : 'bg-indigo-500/5 border-indigo-500/20'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className={`w-2 h-2 rounded-full mt-1.5 ${notif.read ? 'bg-slate-600' : 'bg-indigo-400'}`} />
                              <div className="flex-1">
                                <p className="text-xs font-medium">{notif.text}</p>
                                <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown or Login CTA */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1 pr-3 rounded-full border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold font-sans">
                    JD
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className={`absolute right-0 mt-2 w-56 rounded-2xl p-2 shadow-2xl border ${
                        isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="px-3 py-2 border-b border-slate-800/50 mb-1.5">
                        <div className="text-xs font-semibold">John Doe</div>
                        <div className="text-[10px] text-slate-400">john.doe@university.edu</div>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span className="text-[9px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/20">
                            {userRole}
                          </span>
                        </div>
                      </div>

                      {/* Role switcher for evaluation purposes */}
                      <div className="px-3 py-1.5 border-b border-slate-800/50 mb-1.5">
                        <div className="text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">Switch View Mode</div>
                        <div className="grid grid-cols-3 gap-1">
                          {['student', 'recruiter', 'admin'].map((role) => (
                            <button
                              key={role}
                              onClick={() => {
                                setUserRole(role);
                                setProfileOpen(false);
                                if (role === 'student') setActivePage('student-dashboard');
                                if (role === 'recruiter') setActivePage('recruiter-portal');
                                if (role === 'admin') setActivePage('admin-dashboard');
                              }}
                              className={`text-[9px] font-bold p-1 rounded border capitalize transition-colors ${
                                userRole === role
                                  ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40'
                                  : 'bg-transparent text-slate-400 border-slate-800 hover:text-slate-200'
                              }`}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => handleNavClick('student-profile')}
                        className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-indigo-500/10 transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        My Profile
                      </button>

                      <button
                        onClick={() => handleNavClick('student-dashboard')}
                        className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-indigo-500/10 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-slate-400" />
                        Dashboard
                      </button>

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-rose-500/10 text-rose-400 transition-colors"
                      >
                        <LogOut className="w-4 h-4 text-rose-400" />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('auth')}
                className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold rounded-xl group bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-400 group-hover:from-indigo-500 group-hover:to-purple-500 hover:text-white text-white focus:ring-4 focus:outline-none focus:ring-indigo-800 mt-2"
              >
                <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#0F172A] rounded-[10px] group-hover:bg-opacity-0">
                  Get Started
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
