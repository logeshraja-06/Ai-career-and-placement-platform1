import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import AIChatbot from './components/AIChatbot';

// Pages
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MockInterview from './pages/MockInterview';
import CodingPractice from './pages/CodingPractice';
import CompanyPrep from './pages/CompanyPrep';
import StudentProfile from './pages/StudentProfile';
import RecruiterPortal from './pages/RecruiterPortal';
import AdminDashboard from './pages/AdminDashboard';

import { BellRing, X } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState('landing');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('student'); // 'student' | 'recruiter' | 'admin'
  const [searchOpen, setSearchOpen] = useState(false);

  // Global notifications
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Resume ATS review updated: +15 points for Java keywords.", time: "10 mins ago", read: false },
    { id: 2, text: "Recruiter from Stripe viewed your profile.", time: "1 hour ago", read: false },
    { id: 3, text: "Microsoft SDE Mock Interview scheduled.", time: "1 day ago", read: true }
  ]);
  const [unreadCount, setUnreadCount] = useState(2);

  // Admin Announcements
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: "FAANG Placement Drive Starts", text: "Registrations are open for Amazon SDE-1 recruitment cycles. Submit updated profiles to clear initial ATS scans." }
  ]);

  // Set default dark mode on document initialization
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage setActivePage={setActivePage} isDarkMode={isDarkMode} setIsLoggedIn={setIsLoggedIn} />;
      case 'auth':
        return <Auth setActivePage={setActivePage} setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />;
      
      // Student Suite
      case 'student-dashboard':
        return <StudentDashboard activePage={activePage} setActivePage={setActivePage} isDarkMode={isDarkMode} />;
      case 'resume-analyzer':
        return <ResumeAnalyzer isDarkMode={isDarkMode} />;
      case 'mock-interview':
        return <MockInterview isDarkMode={isDarkMode} />;
      case 'coding-practice':
        return <CodingPractice isDarkMode={isDarkMode} />;
      case 'company-prep':
        return <CompanyPrep isDarkMode={isDarkMode} />;
      case 'student-profile':
        return <StudentProfile isDarkMode={isDarkMode} />;
      
      // Portals
      case 'recruiter-portal':
        return <RecruiterPortal isDarkMode={isDarkMode} />;
      case 'admin-dashboard':
        return <AdminDashboard isDarkMode={isDarkMode} announcements={announcements} setAnnouncements={setAnnouncements} />;
      default:
        return <LandingPage setActivePage={setActivePage} isDarkMode={isDarkMode} setIsLoggedIn={setIsLoggedIn} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0F172A] text-slate-100' : 'bg-[#F8FAFC] text-slate-800'
    }`}>
      
      {/* Banner Announcement (if any) */}
      {announcements.length > 0 && activePage !== 'auth' && (
        <div className="bg-gradient-to-r from-indigo-650 via-purple-650 to-indigo-650 text-white text-xs py-2.5 px-4 flex items-center justify-between relative z-50 border-b border-indigo-500/20 text-left">
          <div className="flex items-center gap-2 max-w-5xl">
            <span className="flex-shrink-0 px-2 py-0.5 rounded bg-white/10 border border-white/20 text-[9px] font-bold uppercase tracking-wider">Announcement</span>
            <span className="truncate"><strong>{announcements[0].title}:</strong> {announcements[0].text}</span>
          </div>
          <button
            onClick={() => setAnnouncements([])}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
      )}

      {/* Main Header navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        userRole={userRole}
        setUserRole={setUserRole}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        setSearchOpen={setSearchOpen}
        notifications={notifications}
        setNotifications={setNotifications}
        unreadCount={unreadCount}
        setUnreadCount={setUnreadCount}
      />

      {/* Dynamic Content */}
      <div className="flex-grow">
        {renderPage()}
      </div>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Command Palette Spotlight */}
      <CommandPalette
        isOpen={searchOpen}
        setIsOpen={setSearchOpen}
        setActivePage={setActivePage}
        isDarkMode={isDarkMode}
      />

      {/* Collapsible Chatbot */}
      <AIChatbot isDarkMode={isDarkMode} />
      
    </div>
  );
}
