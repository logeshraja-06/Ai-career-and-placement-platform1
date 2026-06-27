import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, RefreshCw, Plus, Trash, ArrowRight, Download, Brain, Sparkles } from 'lucide-react';

export default function ResumeAnalyzer({ isDarkMode }) {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragging(true);
    } else if (e.type === 'dragleave') {
      setDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (selectedFile) => {
    setFile(selectedFile);
    setScanning(true);
    setResults(null);

    // Simulate scanning
    setTimeout(() => {
      setScanning(false);
      setResults({
        atsScore: 84,
        skillMatch: 78,
        keywords: {
          matched: ['React', 'JavaScript', 'Node.js', 'PostgreSQL', 'Git', 'REST APIs'],
          missing: ['Docker', 'AWS (S3/EC2)', 'Redis', 'Unit Testing (Jest)', 'CI/CD Pipelines']
        },
        grammar: [
          { original: "Responsible for writing backend codes and fixing query issues", suggestion: "Engineered scalable REST APIs and optimized SQL database queries, reducing query latency by 24%", type: "action" },
          { original: "Worked with teammates in agile scrum environment", suggestion: "Collaborated in an Agile cross-functional team of 6, participating in sprint planning and daily standups", type: "impact" }
        ],
        projectSuggestions: [
          { title: "E-Commerce Database", advice: "Quantify database metrics. Add details like 'handled 10k+ concurrent requests' or 'normalized tables to 3NF to prevent redundancy'." },
          { title: "Portfolio Prep", advice: "Replace generic CSS tags with specific UI libraries. Highlight your use of Framer Motion and Tailwind CSS utility architectures." }
        ],
        generalFeedback: [
          "Format phone numbers and LinkedIn handles clearly in the header section.",
          "Keep descriptions to 3-4 bullet points maximum per role to ensure readability.",
          "Avoid using visual progress bars or scales for technical skill ratings, as parser algorithms filter them out."
        ]
      });
    }, 2000);
  };

  const reanalyze = () => {
    if (file) processFile(file);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <div className="text-left space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">AI Resume Analyzer</h1>
        <p className="text-xs text-slate-400">Upload your CV in PDF format to receive immediate ATS optimization scores and phrasing adjustments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: UPLOAD ZONE & RAW DETAILS */}
        <div className="lg:col-span-1 space-y-6">
          <div className={`p-6 rounded-3xl border flex flex-col items-center justify-center text-center ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 w-full text-left">Upload Document</h3>
            
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`w-full border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-3 transition-colors cursor-pointer ${
                dragging
                  ? 'border-indigo-500 bg-indigo-500/5'
                  : 'border-slate-800 hover:border-slate-700 bg-slate-950/20'
              }`}
            >
              <Upload className={`w-8 h-8 ${dragging ? 'text-indigo-400 animate-bounce' : 'text-slate-500'}`} />
              <div className="text-xs font-semibold text-slate-350">
                Drag and drop your PDF here, or <span className="text-indigo-400 hover:underline">browse</span>
              </div>
              <input type="file" accept=".pdf" onChange={handleFileSelect} className="hidden" id="resume-input" />
              <label htmlFor="resume-input" className="absolute inset-0 cursor-pointer"></label>
              <div className="text-[10px] text-slate-500">Supports PDF format (Max. 5MB)</div>
            </div>

            {file && (
              <div className="mt-4 w-full p-3 rounded-xl border border-slate-800 bg-slate-950/40 flex items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  <div className="truncate text-xs font-semibold text-slate-300">{file.name}</div>
                </div>
                <button onClick={reanalyze} className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200">
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* PARSING ANIMATION */}
          {scanning && (
            <div className={`p-6 rounded-3xl border flex flex-col items-center justify-center text-center space-y-4 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <Brain className="w-6 h-6 text-indigo-400 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-350">Analyzing Semantics</h4>
                <p className="text-[10px] text-slate-500 mt-1">Comparing structure against Greenhouse standard criteria...</p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: DETAILED REPORT */}
        <div className="lg:col-span-2">
          {results ? (
            <div className="space-y-6">
              {/* ATS & Match Header Card */}
              <div className={`p-6 rounded-3xl border ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              } flex flex-col md:flex-row items-center gap-8`}>
                {/* Radial Gauge */}
                <div className="relative w-36 h-36 flex items-center justify-center flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="58" stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} strokeWidth="10" fill="transparent" />
                    <circle cx="72" cy="72" r="58" stroke="#6366f1" strokeWidth="10" fill="transparent" strokeDasharray="364" strokeDashoffset={364 - (364 * results.atsScore) / 100} strokeLinecap="round" className="transition-all duration-1000" />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-slate-100">{results.atsScore}%</span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">ATS Score</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3.5 text-left">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-200">Evaluation: Ready</h3>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">Great</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Your resume matches most core standards. Rectifying missing keyword clusters and incorporating the suggested action-impact verbs will push your index past 90%.
                  </p>
                  <div className="flex gap-6 text-xs border-t border-slate-800/60 pt-3">
                    <div>
                      <span className="text-slate-400">Skill Match:</span>{' '}
                      <span className="font-bold text-indigo-400">{results.skillMatch}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Suggested Action Verbs:</span>{' '}
                      <span className="font-bold text-indigo-400">+4 insertions</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Keywords Tag clouds */}
              <div className={`p-6 rounded-3xl border text-left space-y-4.5 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Keywords Density Scan</h3>
                
                {/* Matched */}
                <div className="space-y-2">
                  <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Matched Keywords ({results.keywords.matched.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {results.keywords.matched.map(kw => (
                      <span key={kw} className="text-[10px] px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">{kw}</span>
                    ))}
                  </div>
                </div>

                {/* Missing */}
                <div className="space-y-2 pt-2">
                  <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" /> Missing Keywords ({results.keywords.missing.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {results.keywords.missing.map(kw => (
                      <span key={kw} className="text-[10px] px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/10">{kw}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Phrasing & Grammar suggestion boxes */}
              <div className={`p-6 rounded-3xl border text-left space-y-4 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Grammar & Phrasing Corrections</h3>
                
                <div className="space-y-3.5">
                  {results.grammar.map((gram, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-950/40 border border-slate-850 space-y-2">
                      <div className="text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-fit">
                        {gram.type === 'action' ? 'Replace Action Verb' : 'Add Impact Quantifiers'}
                      </div>
                      
                      <div className="text-xs text-rose-400 line-through pl-4 relative font-sans">
                        <span className="absolute left-0 top-0 text-[10px]">-</span>
                        {gram.original}
                      </div>
                      
                      <div className="text-xs text-emerald-400 pl-4 relative font-semibold font-sans">
                        <span className="absolute left-0 top-0 text-[10px]">+</span>
                        {gram.suggestion}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project improvements */}
              <div className={`p-6 rounded-3xl border text-left space-y-4 ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Feedback & Structuring</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.projectSuggestions.map((proj) => (
                    <div key={proj.title} className="p-4 rounded-2xl border border-slate-850 bg-slate-950/20 space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> {proj.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{proj.advice}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action: Compile PDF */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => alert("Simulated: Recompiling optimized PDF in background...")}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold rounded-xl text-white shadow-lg transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download Optimized Resume
                </button>
              </div>
            </div>
          ) : (
            <div className={`p-16 rounded-3xl border text-center flex flex-col items-center justify-center space-y-4 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <FileText className="w-12 h-12 text-slate-500" />
              <div>
                <h3 className="text-sm font-bold text-slate-350">Awaiting Upload</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Upload a resume to begin parsing semantics and retrieving placement suitability indicators.</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
