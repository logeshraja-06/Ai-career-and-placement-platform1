import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Search, ArrowRight, BookOpen, ExternalLink, HelpCircle, UserCheck, DollarSign } from 'lucide-react';

export default function CompanyPrep({ isDarkMode }) {
  const [activeCompany, setActiveCompany] = useState(0);
  const [search, setSearch] = useState('');

  const companies = [
    {
      name: 'Google',
      salary: '$140k - $210k',
      rounds: ['Online Assessment (Coding)', 'Technical Phone Screen (DSA)', '3-4 Virtual Onsite Rounds (System Design & DSA)', 'Googlyness Round (Behavioral)'],
      questions: [
        { q: "Median of Two Sorted Arrays", diff: "Hard" },
        { q: "Find First and Last Position of Element in Sorted Array", diff: "Medium" },
        { q: "Design dynamic distributed key-value store", diff: "Hard" }
      ],
      experiences: [
        "Focused heavily on complex trees and graph traversal operations.",
        "System design round was interactive. Be vocal about core trade-offs like Latency vs Consistency."
      ],
      resources: ['Google Placement Guide PDF', 'System Design Checklist', 'Top 50 Google DSA Sheet']
    },
    {
      name: 'Amazon',
      salary: '$120k - $185k',
      rounds: ['Online Assessment (Coding & Work Style)', 'Technical Interview 1 (DSA & Leadership Principles)', 'Technical Interview 2 (System Architecture)', 'Bar Raiser Round (Leadership focus)'],
      questions: [
        { q: "Merge k Sorted Lists", diff: "Hard" },
        { q: "Word Search II", diff: "Hard" },
        { q: "Design scalable shopping cart system", diff: "Medium" }
      ],
      experiences: [
        "Make sure to memorize Amazon's 16 Leadership Principles and structure behavioral replies accordingly.",
        "Coding questions centered around arrays and hash maps."
      ],
      resources: ['Amazon SDE Preparation Book', 'Leadership Principles STAR sheet', 'Amazon DSA Practice Sheet']
    },
    {
      name: 'Microsoft',
      salary: '$125k - $190k',
      rounds: ['Initial CV Screening & Coding Test', 'Technical Round 1 (Algorithms & Design)', 'Technical Round 2 (Code quality & Optimization)', 'Director Round (System fit & Tech depth)'],
      questions: [
        { q: "Reverse Nodes in k-Group", diff: "Hard" },
        { q: "Spiral Matrix", diff: "Medium" },
        { q: "Design a web crawler task worker", diff: "Medium" }
      ],
      experiences: [
        "Expect discussions on runtime optimizations, memory management, and pointers.",
        "Prepare system threads and operating system concepts."
      ],
      resources: ['Microsoft SDE Prep Manual', 'Low Level Design Patterns', 'Microsoft Core DSA Sheet']
    },
    {
      name: 'Zoho',
      salary: '$8k - $18k (Regional base)',
      rounds: ['Written Aptitude & Programming basics', 'Structured Coding round (Implement core algorithms)', 'Technical Interview (OOP & databases)', 'HR Fitment Round'],
      questions: [
        { q: "Sort array based on frequency of elements", diff: "Medium" },
        { q: "Implement basic regular expression matcher", diff: "Medium" },
        { q: "OOP: Design an office booking registry system", diff: "Medium" }
      ],
      experiences: [
        "Aptitude questions are trickier than coding. Brush up on probability and puzzle sets.",
        "Be ready to write codes on paper or dry-run in front of panels without compilers."
      ],
      resources: ['Zoho Written Rounds Questions', 'OOP design patterns cheatsheet', 'Zoho Aptitude Mock Test']
    },
    {
      name: 'TCS',
      salary: '$6k - $12k (Regional base)',
      rounds: ['National Qualifier Test (NQT) - Aptitude & Coding', 'Technical Interview (C/C++, Java, DBMS)', 'Managerial Fitment Round', 'HR Round'],
      questions: [
        { q: "Program to reverse string without library functions", diff: "Easy" },
        { q: "SQL queries using nested joins and aggregates", diff: "Medium" }
      ],
      experiences: [
        "Know your final-year college project inside out. They will drill you on database schemas.",
        "Communication skills play a major role in the fitment round."
      ],
      resources: ['TCS NQT Syllabus Sheet', 'SQL Interview Cheatsheet', 'TCS Prime Coding Guide']
    }
  ];

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Company Preparation Hub</h1>
          <p className="text-xs text-slate-400">Unlock company-specific placement files, interview rounds schedules, and common question checklists.</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search company..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveCompany(0);
            }}
            className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: COMPANIES INDEX */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="px-3 py-1.5 text-slate-450 text-[10px] font-bold uppercase tracking-wider text-left">Corporates List</div>
          
          <div className="space-y-2.5 max-h-[480px] overflow-y-auto custom-scrollbar pr-1">
            {filtered.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">No matching companies found.</div>
            ) : (
              filtered.map((comp, idx) => {
                // Find actual index in original array
                const origIdx = companies.findIndex(c => c.name === comp.name);
                return (
                  <button
                    key={comp.name}
                    onClick={() => setActiveCompany(origIdx)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      activeCompany === origIdx
                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-900/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center text-slate-350">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-200">{comp.name}</div>
                        <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" /> {comp.salary}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600" />
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: PREPARATION MODULE DETAILS */}
        <div className="lg:col-span-8">
          {companies[activeCompany] ? (
            <div className="space-y-6">
              
              {/* Header metrics card */}
              <div className={`p-6 rounded-3xl border text-left flex flex-col md:flex-row justify-between md:items-center gap-6 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-100">{companies[activeCompany].name} Prep Hub</h2>
                    <p className="text-[10px] text-slate-400 mt-0.5">Average Salary Benchmarks: <span className="font-semibold text-slate-200">{companies[activeCompany].salary}</span></p>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Redirecting to ${companies[activeCompany].name} mock code list...`)}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white rounded-xl shadow-lg transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4" /> Practice Mock Test
                </button>
              </div>

              {/* Rounds & Interview Flow */}
              <div className={`p-6 rounded-3xl border text-left space-y-4.5 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interview Rounds Breakdown</h3>
                <div className="relative pl-6 border-l-2 border-slate-800 space-y-5">
                  {companies[activeCompany].rounds.map((round, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-[8px] font-bold text-indigo-400">{idx + 1}</span>
                      <h4 className="text-xs font-bold text-slate-200">{round.split('(')[0].trim()}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{round.includes('(') ? round.split('(')[1].replace(')', '') : 'General evaluation'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Questions & Candidate Experiences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Questions */}
                <div className={`p-6 rounded-3xl border text-left space-y-4 ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
                }`}>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top Interview Questions</h3>
                  <div className="space-y-3">
                    {companies[activeCompany].questions.map((q, idx) => (
                      <div key={idx} className="p-3 rounded-xl border border-slate-850 bg-slate-950/20 flex items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-300 font-medium font-sans leading-relaxed">{q.q}</span>
                        </div>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border ${
                          q.diff === 'Hard' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}>{q.diff}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experiences */}
                <div className={`p-6 rounded-3xl border text-left space-y-4 ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
                }`}>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Candidate Reviews</h3>
                  <div className="space-y-3">
                    {companies[activeCompany].experiences.map((exp, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/20 flex items-start gap-2.5">
                        <UserCheck className="w-4.5 h-4.5 text-emerald-450 flex-shrink-0 mt-0.5" />
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">"{exp}"</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* PDF Preparation Resources list */}
              <div className={`p-6 rounded-3xl border text-left space-y-4 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Preparation Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {companies[activeCompany].resources.map((res) => (
                    <a
                      key={res}
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert(`Simulated downloading: ${res}`); }}
                      className="p-3 rounded-xl border border-slate-850 bg-slate-950/20 text-xs font-semibold text-slate-350 hover:text-indigo-400 hover:border-indigo-500/20 transition-all flex items-center justify-between"
                    >
                      <span>{res}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className={`p-16 rounded-3xl border text-center flex flex-col items-center justify-center space-y-4 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <Building2 className="w-12 h-12 text-slate-500" />
              <div>
                <h3 className="text-sm font-bold text-slate-350">No Selection</h3>
                <p className="text-xs text-slate-500 mt-1">Select a company from the left panel index to load core preparation datasets.</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
