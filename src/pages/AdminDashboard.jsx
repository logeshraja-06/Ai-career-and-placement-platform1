import React, { useState } from 'react';
import { Shield, Users, Building, Terminal, BellRing, Settings, Sparkles, Check, Play } from 'lucide-react';

export default function AdminDashboard({ isDarkMode, announcements, setAnnouncements }) {
  const [annTitle, setAnnTitle] = useState('');
  const [annText, setAnnText] = useState('');
  
  const [systemLogs, setSystemLogs] = useState([
    { timestamp: '2026-06-27 22:15:30', level: 'INFO', message: 'Vite server bundle re-compiled successfully.' },
    { timestamp: '2026-06-27 22:04:12', level: 'WARN', message: 'API limits reached 80% on ATS parser middleware.' },
    { timestamp: '2026-06-27 21:55:01', level: 'INFO', message: 'User reference #2026CSE094 profile settings updated.' }
  ]);

  const [partners, setPartners] = useState([
    { name: 'Google Inc.', applicants: 48, status: 'Active' },
    { name: 'Amazon Corp.', applicants: 72, status: 'Active' },
    { name: 'Stripe Co.', applicants: 15, status: 'Awaiting Validation' }
  ]);

  const handlePostAnnouncement = (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annText.trim()) return;
    setAnnouncements([{ title: annTitle, text: annText, id: Date.now() }, ...announcements]);
    setAnnTitle('');
    setAnnText('');
    alert("Simulated: Global banner announcement published to all active dashboards.");
  };

  const handleValidatePartner = (name) => {
    setPartners(partners.map(p => p.name === name ? { ...p, status: 'Active' } : p));
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* HEADER */}
      <div className="text-left space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Admin Console</h1>
        <p className="text-xs text-slate-400">Configure global platform configurations, approve partner recruiter requests, publish notification banners, and trace system logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* LEFT COLUMN: ANNOUNCEMENTS & LOGS */}
        <div className="lg:col-span-2 space-y-6">
          {/* Post announcement */}
          <div className={`p-5 rounded-3xl border text-left ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BellRing className="w-4 h-4 text-indigo-400" /> Post Global Banner Announcement
            </h3>

            <form onSubmit={handlePostAnnouncement} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Banner Headline</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Amazon SDE-1 Drive 2026 Begins"
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Banner Details Text</label>
                <textarea
                  value={annText}
                  onChange={(e) => setAnnText(e.target.value)}
                  placeholder="Insert instructions or placement details..."
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 h-20 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1"
              >
                Publish Global Announcement
              </button>
            </form>
          </div>

          {/* System logs */}
          <div className={`p-5 rounded-3xl border text-left flex-1 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3.5 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-indigo-400" /> System Audit Logs Trace
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar">
              {systemLogs.map((log, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-slate-850 bg-slate-950/20 font-mono text-[10px] space-y-1 leading-relaxed">
                  <div className="flex justify-between items-center text-[8px]">
                    <span className="text-slate-550">{log.timestamp}</span>
                    <span className={`px-1.5 rounded ${
                      log.level === 'WARN' ? 'bg-rose-500/10 text-rose-400' : 'bg-indigo-500/10 text-indigo-400'
                    }`}>{log.level}</span>
                  </div>
                  <div className="text-slate-350">{log.message}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RECRUITER VERIFICATION & METRICS */}
        <div className="space-y-6">
          {/* System metrics widgets */}
          <div className={`p-5 rounded-3xl border text-left ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">System Health</h3>
            
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Active Users', val: '1,204' },
                { label: 'API Gateway', val: '99.98%' },
                { label: 'ATS Microservice', val: '42 ms' },
                { label: 'Memory Usage', val: '12% / 100%' }
              ].map((m, idx) => (
                <div key={idx} className="p-3 border border-slate-850 bg-slate-950/20 rounded-2xl">
                  <div className="text-[8px] font-bold text-slate-500 uppercase">{m.label}</div>
                  <div className="text-sm font-extrabold text-slate-200 mt-1">{m.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recruiter verification roster */}
          <div className={`p-5 rounded-3xl border text-left ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-indigo-400" /> Recruiter Registrations
            </h3>

            <div className="space-y-3">
              {partners.map((partner) => (
                <div key={partner.name} className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/20 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{partner.name}</h4>
                    <p className="text-[9px] text-slate-500 mt-1">{partner.applicants} applicant records</p>
                  </div>

                  {partner.status === 'Awaiting Validation' ? (
                    <button
                      onClick={() => handleValidatePartner(partner.name)}
                      className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold text-white rounded-lg shadow-lg"
                    >
                      Validate
                    </button>
                  ) : (
                    <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">Active</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
