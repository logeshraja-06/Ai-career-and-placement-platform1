import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Timer, Award, Play, CheckCircle2, XCircle, ChevronDown, ListFilter, RotateCcw } from 'lucide-react';

export default function CodingPractice({ isDarkMode }) {
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(2700); // 45 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [runLog, setRunLog] = useState(null);

  const questions = [
    {
      id: 1,
      title: 'Longest Palindromic Substring',
      difficulty: 'Medium',
      tags: ['String', 'Dynamic Programming'],
      desc: "Given a string `s`, return the longest palindromic substring in `s`. A palindrome is a string that reads the same backward as forward.",
      input: "s = \"babad\"",
      output: "\"bab\" (or \"aba\")",
      constraints: ["1 <= s.length <= 1000", "s consists of only digits and English letters."],
      templates: {
        javascript: "function longestPalindrome(s) {\n  // Write your code here\n  \n};",
        python: "class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        # Write your code here\n        pass",
        cpp: "class Solution {\npublic:\n    string longestPalindrome(string s) {\n        // Write your code here\n        \n    }\n};"
      }
    },
    {
      id: 2,
      title: 'Median of Two Sorted Arrays',
      difficulty: 'Hard',
      tags: ['Array', 'Binary Search', 'Divide & Conquer'],
      desc: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(m+n)).",
      input: "nums1 = [1,3], nums2 = [2]",
      output: "2.00000",
      constraints: ["nums1.length == m", "nums2.length == n", "0 <= m, n <= 1000", "-10^6 <= nums1[i], nums2[i] <= 10^6"],
      templates: {
        javascript: "function findMedianSortedArrays(nums1, nums2) {\n  // Write your code here\n  \n};",
        python: "class Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        # Write your code here\n        pass",
        cpp: "class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Write your code here\n        \n    }\n};"
      }
    }
  ];

  // Set default template
  useEffect(() => {
    setCode(questions[selectedQuestion].templates[language]);
  }, [selectedQuestion, language]);

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec) => {
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleRun = () => {
    setIsRunning(true);
    setRunLog(null);

    // Simulate compiler execution
    setTimeout(() => {
      setIsRunning(false);
      setRunLog({
        status: 'success',
        runtime: '45 ms',
        memory: '41.2 MB',
        passed: 3,
        total: 3,
        output: '"bab"'
      });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Coding Practice Arena</h1>
          <p className="text-xs text-slate-400">Resolve coding rounds. Your scores are automatically shared with recruiters searching our portal.</p>
        </div>

        {/* Timers & utilities */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <Timer className="w-4 h-4 text-indigo-400" />
            <span>Time Left: <span className="font-mono text-indigo-300">{formatTime(timerSeconds)}</span></span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Language dropdown */}
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl px-4 py-2 pr-8 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-3 pointer-events-none" />
            </div>

            <button
              onClick={() => setCode(questions[selectedQuestion].templates[language])}
              className="p-2 border border-slate-800 bg-slate-900/40 rounded-xl hover:bg-slate-900 text-slate-400 hover:text-slate-200"
              title="Reset Code"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* CORE WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: PROBLEMS DATABASE & DESCRIPTION */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Question List Card */}
          <div className={`p-4 rounded-3xl border text-left ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Challenges</h3>
              <ListFilter className="w-4 h-4 text-slate-400 cursor-pointer" />
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  onClick={() => setSelectedQuestion(idx)}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                    selectedQuestion === idx
                      ? 'bg-indigo-500/10 border-indigo-500/30'
                      : 'bg-slate-950/20 border-slate-850 hover:bg-slate-900/20'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{q.title}</h4>
                    <div className="flex gap-2 mt-1.5">
                      {q.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                    q.difficulty === 'Hard' ? 'bg-rose-500/10 text-rose-450 border-rose-500/20' : 'bg-amber-500/10 text-amber-450 border-amber-500/20'
                  }`}>{q.difficulty}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Question Description */}
          <div className={`p-5 rounded-3xl border text-left flex-1 flex flex-col justify-between ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div className="space-y-4">
              <div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${
                  questions[selectedQuestion].difficulty === 'Hard' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  {questions[selectedQuestion].difficulty}
                </span>
                <h3 className="text-base font-bold text-slate-100 mt-2">{questions[selectedQuestion].title}</h3>
              </div>

              <div className="text-xs text-slate-400 leading-relaxed font-sans prose prose-invert">
                {questions[selectedQuestion].desc}
              </div>

              {/* Example block */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Example Test Case</h4>
                <div className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/40 text-xs font-mono text-slate-300 space-y-1.5">
                  <div><span className="text-slate-550">Input:</span> {questions[selectedQuestion].input}</div>
                  <div><span className="text-slate-550">Output:</span> {questions[selectedQuestion].output}</div>
                </div>
              </div>

              {/* Constraints */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Constraints</h4>
                <ul className="list-disc pl-4 text-[10px] text-slate-500 space-y-1 font-mono">
                  {questions[selectedQuestion].constraints.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-800/60 pt-4 mt-6 text-[10px] text-slate-500">
              <Award className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <span>Solve this challenge to earn 150 Placement Points.</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: INTERACTIVE CODE EDITOR */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Editor Body */}
          <div className={`rounded-3xl border flex flex-col flex-1 min-h-[380px] overflow-hidden ${
            isDarkMode ? 'bg-[#0b0f19] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="px-4 py-2 border-b border-slate-800/40 bg-slate-950/20 flex justify-between items-center text-[10px] text-slate-400">
              <span className="font-mono">{questions[selectedQuestion].title.toLowerCase().replace(/ /g, '_')}.{language === 'python' ? 'py' : language === 'cpp' ? 'cpp' : 'js'}</span>
              <span>Visual Editor Simulation</span>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={`flex-1 p-4 font-mono text-xs focus:outline-none resize-none overflow-y-auto leading-relaxed custom-scrollbar ${
                isDarkMode ? 'bg-[#070b13] text-indigo-200' : 'bg-slate-50 text-slate-800'
              }`}
              style={{ minHeight: '320px' }}
            />

            {/* Run footer controls */}
            <div className="px-4 py-3.5 border-t border-slate-800/40 bg-slate-950/40 flex justify-between items-center">
              <span className="text-[10px] text-slate-500 font-mono">Autocomplete: ON</span>
              
              <div className="flex gap-2">
                <button
                  onClick={handleRun}
                  disabled={isRunning}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white rounded-xl shadow-lg transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isRunning ? 'Compiling...' : 'Run Code'} <Play className="w-3.5 h-3.5 fill-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Compiler log output */}
          {(isRunning || runLog) && (
            <div className={`p-5 rounded-3xl border text-left ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Console Log Output</h3>
              
              {isRunning && (
                <div className="flex items-center gap-3.5 py-4">
                  <div className="w-5 h-5 rounded-full border-2 border-indigo-500/25 border-t-indigo-500 animate-spin" />
                  <span className="text-xs text-slate-400 font-mono">Executing code against test cases...</span>
                </div>
              )}

              {runLog && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4.5 h-4.5" /> All Tests Passed ({runLog.passed}/{runLog.total})
                    </span>
                    <span className="text-[10px] text-slate-500">Runtime: <span className="font-mono font-bold text-slate-350">{runLog.runtime}</span></span>
                    <span className="text-[10px] text-slate-500">Memory: <span className="font-mono font-bold text-slate-350">{runLog.memory}</span></span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/40 text-xs font-mono text-slate-400 space-y-1">
                    <div><span className="text-slate-550">stdout:</span> Code parsed in environment.</div>
                    <div><span className="text-slate-550">returned:</span> {runLog.output}</div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
