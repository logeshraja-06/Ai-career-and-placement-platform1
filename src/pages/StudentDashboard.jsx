import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { LayoutDashboard, FileText, Video, Code, BookOpen, User, Bell, CheckSquare, Calendar, Award, TrendingUp, Briefcase, Plus, Check } from 'lucide-react';

export default function StudentDashboard({ activePage, setActivePage, isDarkMode }) {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Revise dynamic programming problems', completed: false },
    { id: 2, text: 'Optimize resume keywords for Amazon SDE role', completed: true },
    { id: 3, text: 'Schedule mock interview for Google SDE-1', completed: false }
  ]);
  const [newTodo, setNewTodo] = useState('');

  const chartData = [
    { name: 'Mon', codeTasks: 3, mockScore: 65 },
    { name: 'Tue', codeTasks: 5, mockScore: 70 },
    { name: 'Wed', codeTasks: 4, mockScore: 72 },
    { name: 'Thu', codeTasks: 8, mockScore: 80 },
    { name: 'Fri', codeTasks: 6, mockScore: 85 },
    { name: 'Sat', codeTasks: 10, mockScore: 84 },
    { name: 'Sun', codeTasks: 12, mockScore: 92 }
  ];

  const badges = [
    { title: 'ATS Master', desc: 'Score above 85% on ATS resume parser', icon: '🏆', color: 'from-amber-500/10 to-orange-500/10 text-amber-500 border-amber-500/20' },
    { title: 'Recursion Guru', desc: 'Completed all recursion coding tasks', icon: '💻', color: 'from-sky-500/10 to-indigo-500/10 text-sky-400 border-sky-400/20' },
    { title: 'Stripe Prepared', desc: 'Finished preparation modules for Stripe', icon: '💳', color: 'from-purple-500/10 to-pink-500/10 text-purple-400 border-purple-400/20' }
  ];

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[90vh] gap-6 p-4 md:p-6">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className={`w-full lg:w-64 rounded-3xl border p-5 flex flex-col gap-2.5 h-fit ${
        isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
      }`}>
        <div className="px-3 py-2 text-slate-400 text-[10px] font-bold uppercase tracking-wider">Student Console</div>
        
        <button
          onClick={() => setActivePage('student-dashboard')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'student-dashboard'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard Overview
        </button>

        <button
          onClick={() => setActivePage('resume-analyzer')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'resume-analyzer'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <FileText className="w-4 h-4" />
          AI Resume Analyzer
        </button>

        <button
          onClick={() => setActivePage('mock-interview')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'mock-interview'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <Video className="w-4 h-4" />
          AI Mock Interview
        </button>

        <button
          onClick={() => setActivePage('coding-practice')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'coding-practice'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <Code className="w-4 h-4" />
          Coding Practice
        </button>

        <button
          onClick={() => setActivePage('company-prep')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'company-prep'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Company Prep
        </button>

        <button
          onClick={() => setActivePage('student-profile')}
          className={`flex items-center gap-3 w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            activePage === 'student-profile'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-transparent text-slate-400 hover:bg-indigo-500/5 hover:text-indigo-400'
          }`}
        >
          <User className="w-4 h-4" />
          My Profile
        </button>
      </aside>

      {/* 2. DASHBOARD BODY */}
      <main className="flex-1 space-y-6">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Resume ATS Score', val: '85%', desc: 'Skill Match: 92%', icon: <FileText className="w-4 h-4 text-indigo-400" /> },
            { label: 'Mock Score Avg', val: '86.4', desc: 'Confidence: High', icon: <Video className="w-4 h-4 text-purple-400" /> },
            { label: 'Coding Practice', val: '44 solved', desc: 'Percentile: 95th', icon: <Code className="w-4 h-4 text-sky-400" /> },
            { label: 'Profile Completion', val: '95%', desc: '1 Section left', icon: <User className="w-4 h-4 text-emerald-400" /> }
          ].map((card, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border flex flex-col justify-between h-28 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/85 hover:bg-slate-900/60' : 'bg-white border-slate-200'
            } transition-colors`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{card.label}</span>
                {card.icon}
              </div>
              <div>
                <div className="text-xl font-extrabold text-slate-200">{card.val}</div>
                <div className="text-[9px] text-slate-500 mt-1 font-sans">{card.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts & Badges Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coding Graph (Recharts) */}
          <div className={`p-5 rounded-3xl border lg:col-span-2 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Performance Graph</h3>
                <h4 className="text-sm font-bold text-slate-250 mt-1">Weekly Task Progression</h4>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +20% solved
              </span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTasks" cx="0" cy="0" r="1" gradientTransform="rotate(90)">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                      border: '1px solid #334155',
                      borderRadius: '12px'
                    }}
                  />
                  <Area type="monotone" dataKey="codeTasks" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorTasks)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Badges / Achievements list */}
          <div className={`p-5 rounded-3xl border flex flex-col justify-between ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3.5">Achievements & Badges</h3>
              <div className="space-y-3">
                {badges.map((badge) => (
                  <div key={badge.title} className={`p-2.5 rounded-xl border flex items-center gap-3 bg-gradient-to-r ${badge.color}`}>
                    <span className="text-lg">{badge.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-slate-200">{badge.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{badge.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => setActivePage('student-profile')}
              className="w-full mt-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-950/20 text-[11px] font-bold text-slate-400 rounded-xl hover:text-slate-200 transition-colors"
            >
              View Portfolio Certifications
            </button>
          </div>
        </div>

        {/* Todo & Calendar widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Todo List */}
          <div className={`p-5 rounded-3xl border lg:col-span-2 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Todo Planner</h3>
            <form onSubmit={handleAddTodo} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add new task..."
                className={`flex-1 rounded-xl text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 border ${
                  isDarkMode ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-50 border-slate-200'
                }`}
              />
              <button type="submit" className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-colors flex-shrink-0">
                <Plus className="w-4 h-4" />
              </button>
            </form>

            <div className="space-y-2">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  onClick={() => toggleTodo(todo.id)}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all hover:bg-slate-900/25 ${
                    todo.completed
                      ? 'border-indigo-500/10 text-slate-500 line-through bg-indigo-500/5'
                      : (isDarkMode ? 'border-slate-850 text-slate-350 bg-slate-950/20' : 'border-slate-100 text-slate-700')
                  }`}
                >
                  <span className="text-xs">{todo.text}</span>
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    todo.completed ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-750'
                  }`}>
                    {todo.completed && <Check className="w-2.5 h-2.5" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar View (Placement Schedule mockup) */}
          <div className={`p-5 rounded-3xl border ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Placement Calendar</h3>
            <div className="space-y-3.5">
              {[
                { date: 'Jun 28', event: 'Google SDE Mock Round', time: '11:00 AM', tag: 'Google', color: 'bg-purple-500/10 text-purple-400' },
                { date: 'Jul 02', event: 'Amazon SDE Direct Drive', time: '10:00 AM', tag: 'Amazon', color: 'bg-amber-500/10 text-amber-400' },
                { date: 'Jul 05', event: 'Vite & Tailwind Test', time: '02:00 PM', tag: 'TCS', color: 'bg-sky-500/10 text-sky-400' }
              ].map((cal) => (
                <div key={cal.event} className="flex items-start gap-3">
                  <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-indigo-500/5 border border-indigo-500/10 w-12 text-center">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase">{cal.date.split(' ')[0]}</span>
                    <span className="text-xs font-bold text-slate-250 mt-0.5">{cal.date.split(' ')[1]}</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="text-xs font-bold text-slate-250">{cal.event}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{cal.time} • <span className={`px-1 rounded ${cal.color}`}>{cal.tag}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
