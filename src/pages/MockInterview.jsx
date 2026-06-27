import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Mic, ShieldAlert, Sparkles, Building2, Briefcase, Award, ArrowRight, Play, CheckCircle, HelpCircle } from 'lucide-react';

export default function MockInterview({ isDarkMode }) {
  // 'setup' | 'interview' | 'report'
  const [stage, setStage] = useState('setup');
  const [company, setCompany] = useState('Google');
  const [role, setRole] = useState('Software Developer');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');

  const questions = [
    "Tell me about a time you solved a complex backend concurrency bug. What tools did you use?",
    "Explain how you would design a rate limiter middleware for a high-traffic payment processing service.",
    "Describe a conflict you had with a fellow developer and how you reached a compromise."
  ];

  const pastInterviews = [
    { company: 'Amazon', role: 'Frontend Engineer', date: '2026-06-20', score: 85 },
    { company: 'Zoho', role: 'Full Stack Dev', date: '2026-06-15', score: 92 },
    { company: 'Microsoft', role: 'SDE-1', date: '2026-06-10', score: 78 }
  ];

  const handleStart = () => {
    setStage('interview');
    setQuestionIdx(0);
    setTranscript('');
    setIsRecording(false);
  };

  const handleNext = () => {
    if (questionIdx < questions.length - 1) {
      setQuestionIdx(questionIdx + 1);
      setTranscript('');
      setIsRecording(false);
    } else {
      setStage('report');
    }
  };

  // Mock speech transcribing trigger
  useEffect(() => {
    let interval;
    if (isRecording) {
      const texts = [
        "In my previous project, we encountered a thread deadlock on the database connections...",
        "We diagnosed the issue using pg_stat_activity logs and normalized connection limits...",
        "Ultimately, we resolved the race condition by introducing transactional locking mechanisms."
      ];
      let charIdx = 0;
      interval = setInterval(() => {
        if (charIdx < texts[questionIdx].length) {
          setTranscript(prev => prev + texts[questionIdx].charAt(charIdx));
          charIdx++;
        } else {
          clearInterval(interval);
        }
      }, 30);
    }
    return () => clearInterval(interval);
  }, [isRecording, questionIdx]);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      
      <div className="text-left space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">AI Mock Interview</h1>
        <p className="text-xs text-slate-400">Secure career placements by practicing specialized technical and behavioral interview panels with real-time feedback.</p>
      </div>

      <AnimatePresence mode="wait">
        
        {/* STAGE 1: SETUP PANEL */}
        {stage === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left: configuration cards */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border text-left space-y-6 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Configure Interview Session</h3>
              
              {/* Company Selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-300">Choose Company</label>
                <div className="flex flex-wrap gap-2">
                  {['Google', 'Amazon', 'Microsoft', 'Zoho', 'TCS', 'Infosys'].map(comp => (
                    <button
                      key={comp}
                      onClick={() => setCompany(comp)}
                      className={`text-xs px-4 py-2.5 rounded-xl border font-semibold capitalize transition-all ${
                        company === comp
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {comp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-300">Target Role</label>
                <div className="flex flex-wrap gap-2">
                  {['Software Developer', 'Frontend Engineer', 'Backend Engineer', 'Product Manager', 'HR Manager'].map(rl => (
                    <button
                      key={rl}
                      onClick={() => setRole(rl)}
                      className={`text-xs px-4 py-2.5 rounded-xl border font-semibold capitalize transition-all ${
                        role === rl
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {rl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-300">Difficulty Grade</label>
                <div className="flex gap-2">
                  {['Easy', 'Medium', 'Hard'].map(diff => (
                    <button
                      key={diff}
                      onClick={() => setDifficulty(diff)}
                      className={`text-xs px-4 py-2.5 rounded-xl border font-semibold capitalize transition-all flex-1 ${
                        difficulty === diff
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStart}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-xs font-semibold text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-colors shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" /> Start Simulation
              </button>
            </div>

            {/* Right: past interview lists */}
            <div className={`p-6 rounded-3xl border text-left flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Past Sessions Logs</h3>
                <div className="space-y-3">
                  {pastInterviews.map((past, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-850 bg-slate-950/20 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-slate-250">{past.company} • {past.role}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{past.date}</div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        past.score >= 85 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>{past.score}% score</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-2.5 mt-4">
                <ShieldAlert className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-relaxed">Hardware permissions (camera & microphone) are required to capture behavioral patterns during the interview.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE 2: INTERVIEW PANEL */}
        {stage === 'interview' && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Main Video Camera & waveform screen */}
            <div className="lg:col-span-2 space-y-4">
              <div className={`rounded-3xl border overflow-hidden relative aspect-video bg-slate-950 shadow-2xl ${
                isDarkMode ? 'border-slate-800' : 'border-slate-200'
              }`}>
                {/* Mock Webcam Screen */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-indigo-500/10 flex items-center justify-center absolute scale-105 animate-ping"></div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg relative">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                  {/* Subtle video glow lines */}
                  <span className="absolute bottom-4 left-4 text-xs font-semibold bg-slate-900/80 px-2.5 py-1 rounded-lg flex items-center gap-2 border border-slate-800/80">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span> Camera Simulation Active
                  </span>
                </div>

                {/* Question panel footer overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-sm border-t border-slate-800/40 p-5 text-left space-y-1.5">
                  <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Question {questionIdx + 1} of {questions.length}</div>
                  <h4 className="text-xs font-bold text-slate-100 leading-relaxed font-sans">{questions[questionIdx]}</h4>
                </div>
              </div>

              {/* Speech Waveform visualizer */}
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsRecording(!isRecording)}
                    className={`p-3 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <div>
                    <h5 className="text-xs font-bold text-slate-200">{isRecording ? 'Listening...' : 'Microphone muted'}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{isRecording ? 'Speech transcription engine active' : 'Click to answer'}</p>
                  </div>
                </div>

                {/* Animated speech bouncing bars */}
                <div className="h-6 flex items-end gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      style={{
                        height: isRecording ? `${Math.floor(Math.random() * 20) + 6}px` : '4px',
                        animationDelay: `${i * 120}ms`
                      }}
                      className={`w-1 rounded-t ${isRecording ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Transcription Feed & Controls */}
            <div className={`p-5 rounded-3xl border text-left flex flex-col justify-between h-[380px] lg:h-auto ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Transcript</h3>
                <div className={`p-4 rounded-2xl border h-52 overflow-y-auto text-xs leading-relaxed font-sans scroll-bar ${
                  isDarkMode ? 'bg-slate-950/40 border-slate-850 text-slate-350' : 'bg-slate-50 border-slate-150 text-slate-700'
                }`}>
                  {transcript ? (
                    <p className="cursor-blink">{transcript}</p>
                  ) : (
                    <p className="text-slate-500 italic">Click the mic button and start speaking to record your answer.</p>
                  )}
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800/40">
                <button
                  onClick={handleNext}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white rounded-xl transition-colors shadow-lg flex items-center justify-center gap-1.5"
                >
                  {questionIdx < questions.length - 1 ? 'Next Question' : 'Complete Interview'} <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setStage('setup')}
                  className="w-full py-2.5 border border-slate-800 hover:bg-slate-900/40 text-slate-400 text-xs font-semibold rounded-xl hover:text-slate-200 transition-all"
                >
                  Cancel Interview
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE 3: INTERVIEW REPORT (FEEDBACK) */}
        {stage === 'report' && (
          <motion.div
            key="report"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Top evaluation card */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border text-left space-y-6 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/60">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Evaluation Scorecard</h3>
                  <h4 className="text-lg font-bold text-slate-250 mt-1">{company} Mock Session Passed</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">Shortlisted</span>
              </div>

              {/* Sub-score grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: 'Overall', score: 86, color: 'text-indigo-400' },
                  { label: 'Technical', score: 85, color: 'text-sky-400' },
                  { label: 'Confidence', score: 82, color: 'text-purple-400' },
                  { label: 'Communication', score: 89, color: 'text-pink-400' },
                  { label: 'HR Aptitude', score: 90, color: 'text-emerald-400' }
                ].map((item) => (
                  <div key={item.label} className="p-3.5 rounded-2xl border border-slate-850 bg-slate-950/20 text-center">
                    <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">{item.label}</div>
                    <div className={`text-2xl font-extrabold ${item.color}`}>{item.score}</div>
                    <div className="text-[8px] text-slate-500 mt-1">/100</div>
                  </div>
                ))}
              </div>

              {/* Question Feedback review logs */}
              <div className="space-y-4 pt-4 border-t border-slate-800/60">
                <h4 className="text-xs font-bold text-slate-350 uppercase tracking-wider">Question Breakdown Feedback</h4>
                
                <div className="space-y-3">
                  {[
                    { q: "Tell me about a concurrency bug...", feedback: "Good structural flow using STAR method. Identified pg_stat_activity connection logging issues clearly. Suggest mentioning Redis locks for optimization.", score: 84 },
                    { q: "Design a rate limiter middleware...", feedback: "Demonstrated accurate logic using token bucket algorithms. Showed clear backend architecture. Suggest highlighting cache memory constraints.", score: 88 }
                  ].map((fb, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-850 bg-slate-950/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-slate-200">Question {i + 1} • {fb.q.slice(0, 30)}...</div>
                        <span className="text-[10px] font-bold text-indigo-400">{fb.score}% score</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{fb.feedback}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions & Help */}
            <div className={`p-6 rounded-3xl border text-left flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Next Prep Goals</h3>
                <div className="space-y-3.5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4.5 h-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-450 leading-relaxed">Perfect database transactions and lock states to boost concurrency scores.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4.5 h-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-450 leading-relaxed">Increase keyword density in SDE resume using action verbs like 'spearheaded'.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-6">
                <button
                  onClick={() => setStage('setup')}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white rounded-xl shadow-lg transition-colors"
                >
                  Configure New Session
                </button>
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 border border-slate-800 hover:bg-slate-900/40 text-slate-400 text-xs font-semibold rounded-xl hover:text-slate-200 transition-all text-center"
                >
                  Export Score PDF
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
