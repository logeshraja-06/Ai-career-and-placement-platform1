import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Briefcase, Search, Plus, CheckCircle, Video, UserCheck, Calendar, Filter, Star } from 'lucide-react';

export default function RecruiterPortal({ isDarkMode }) {
  const [jobs, setJobs] = useState([
    { title: 'Graduate SDE-1', department: 'Engineering', applicants: 124, status: 'Open' },
    { title: 'Frontend Developer', department: 'UI/UX Team', applicants: 45, status: 'Open' },
    { title: 'Data Analyst Internship', department: 'Business Intelligence', applicants: 89, status: 'Closed' }
  ]);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobDept, setNewJobDept] = useState('');
  
  const [candidates, setCandidates] = useState([
    { name: 'John Doe', college: 'Stanford Tech', atsScore: 85, mockScore: 86.4, skills: 'React, Node, SQL', status: 'Shortlisted' },
    { name: 'Jane Smith', college: 'MIT University', atsScore: 92, mockScore: 94.1, skills: 'Python, Docker, AWS', status: 'Pending Review' },
    { name: 'Alice Johnson', college: 'Berkeley Engineering', atsScore: 78, mockScore: 80.5, skills: 'C++, Go, Kubernetes', status: 'Rejected' }
  ]);

  const [activeTab, setActiveTab] = useState('candidates');

  const chartData = [
    { name: 'Applied', count: 250 },
    { name: 'ATS Clear', count: 180 },
    { name: 'Mocks Met', count: 110 },
    { name: 'Shortlisted', count: 45 },
    { name: 'Offered', count: 12 }
  ];

  const handlePostJob = (e) => {
    e.preventDefault();
    if (!newJobTitle.trim() || !newJobDept.trim()) return;
    setJobs([...jobs, { title: newJobTitle, department: newJobDept, applicants: 0, status: 'Open' }]);
    setNewJobTitle('');
    setNewJobDept('');
    alert("Simulated: Posting vacancy job listing to student dashboards...");
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Recruiter Operations</h1>
          <p className="text-xs text-slate-400">Post roles, inspect student ATS scores, review voice/video mock recordings, and schedule interviews.</p>
        </div>

        {/* Tab switch */}
        <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setActiveTab('candidates')}
            className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors ${
              activeTab === 'candidates' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Candidates Search
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors ${
              activeTab === 'jobs' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Postings & Pipeline
          </button>
        </div>
      </div>

      {activeTab === 'candidates' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Candidates search table list */}
          <div className={`lg:col-span-8 p-5 rounded-3xl border text-left ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Candidate Pool</h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter by skills (e.g. React)..."
                  className="bg-slate-950 border border-slate-800 text-[11px] rounded-lg py-1.5 pl-8 pr-3 focus:outline-none focus:border-indigo-500 placeholder:text-slate-650"
                />
              </div>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-500 font-semibold">
                    <th className="pb-3">Candidate</th>
                    <th className="pb-3 text-center">ATS Score</th>
                    <th className="pb-3 text-center">Mock Avg</th>
                    <th className="pb-3">Skills</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/50">
                  {candidates.map((cand) => (
                    <tr key={cand.name} className="hover:bg-slate-900/10">
                      <td className="py-3.5 font-bold text-slate-200">
                        {cand.name}
                        <span className="block text-[9px] text-slate-500 font-normal mt-0.5">{cand.college}</span>
                      </td>
                      <td className="py-3.5 text-center">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          cand.atsScore >= 85 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                        }`}>{cand.atsScore}%</span>
                      </td>
                      <td className="py-3.5 text-center font-bold text-indigo-400">{cand.mockScore}</td>
                      <td className="py-3.5 text-slate-400">{cand.skills}</td>
                      <td className="py-3.5 text-right">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          cand.status === 'Shortlisted'
                            ? 'bg-indigo-500/10 text-indigo-400'
                            : cand.status === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-450'
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          {cand.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick operations & schedule */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* ATS ranking metrics summary */}
            <div className={`p-5 rounded-3xl border text-left ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Hiring Stats</h3>
              <div className="space-y-4">
                {[
                  { label: 'Qualified Candidates', count: 18, pct: '72%' },
                  { label: 'Awaiting Reviews', count: 4, pct: '16%' }
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-slate-850 pb-2">
                    <div>
                      <div className="text-xs font-bold text-slate-200">{stat.label}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Total processed count</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-indigo-400">{stat.count}</div>
                      <div className="text-[9px] text-slate-500 mt-0.5">{stat.pct} total</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated interview invitation */}
            <div className={`p-5 rounded-3xl border text-left ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4.5">Quick Invitation Router</h3>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Candidate Name (e.g. John Doe)"
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="datetime-local"
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-400"
                />
                <button
                  onClick={() => alert("Simulated scheduling email notification sent to candidate.")}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" /> Send Interview Invitation
                </button>
              </div>
            </div>

          </div>

        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Postings panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Post Job Form */}
            <div className={`p-5 rounded-3xl border text-left ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Post Vacant Position</h3>
              
              <form onSubmit={handlePostJob} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Job Title</label>
                  <input
                    type="text"
                    value={newJobTitle}
                    onChange={(e) => setNewJobTitle(e.target.value)}
                    placeholder="e.g. Backend SDE"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Department</label>
                  <input
                    type="text"
                    value={newJobDept}
                    onChange={(e) => setNewJobDept(e.target.value)}
                    placeholder="e.g. Core Engineering"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="md:col-span-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Publish Post
                </button>
              </form>
            </div>

            {/* List postings */}
            <div className={`p-5 rounded-3xl border text-left flex-1 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Active Openings</h3>
              <div className="space-y-3">
                {jobs.map((jb, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/20 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{jb.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-1">{jb.department} • <span className="text-indigo-400 font-semibold">{jb.applicants} applicants</span></p>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{jb.status}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Recharts chart pipeline statistics */}
          <div className={`lg:col-span-5 p-5 rounded-3xl border text-left flex flex-col ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Recruitment Pipeline Funnel</h3>
            
            <div className="h-64 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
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
                  <Bar dataKey="count" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
