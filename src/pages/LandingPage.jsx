import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Video, Code, BookOpen, Briefcase, Shield, BarChart3, Bell, ArrowRight, Star, CheckCircle, Check, ChevronDown, Award } from 'lucide-react';

export default function LandingPage({ setActivePage, isDarkMode, setIsLoggedIn }) {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(null);

  const features = [
    {
      title: 'AI Resume Analyzer',
      desc: 'Instantly score your resume against real-world recruiter ATS systems and get actionable keyword suggestions.',
      icon: <FileText className="w-5 h-5 text-indigo-400" />,
      color: 'from-indigo-500/20 to-purple-500/20',
      borderColor: 'group-hover:border-indigo-500/50',
      page: 'resume-analyzer'
    },
    {
      title: 'AI Mock Interview',
      desc: 'Simulate face-to-face panels with voice and video inputs. Receive comprehensive scores on technical & communication skills.',
      icon: <Video className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'group-hover:border-purple-500/50',
      page: 'mock-interview'
    },
    {
      title: 'Coding Challenges',
      desc: 'Practice algorithms and data structure tasks in our browser-based interactive IDE simulator with instant feedback.',
      icon: <Code className="w-5 h-5 text-sky-400" />,
      color: 'from-sky-500/20 to-indigo-500/20',
      borderColor: 'group-hover:border-sky-500/50',
      page: 'coding-practice'
    },
    {
      title: 'Company Preparation',
      desc: 'Unlock interview question banks, salaries, process guides, and review records for FAANG + top regional tech firms.',
      icon: <BookOpen className="w-5 h-5 text-pink-400" />,
      color: 'from-pink-500/20 to-rose-500/20',
      borderColor: 'group-hover:border-pink-500/50',
      page: 'company-prep'
    },
    {
      title: 'Recruiter Portal',
      desc: 'Enable talent teams to list job postings, sift through student scores, watch video answers, and schedule rounds.',
      icon: <Briefcase className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-orange-500/20',
      borderColor: 'group-hover:border-amber-500/50',
      page: 'recruiter-portal'
    },
    {
      title: 'Analytics & Growth',
      desc: 'Track metrics, view performance line charts, and check placement progress trends in beautiful analytical widgets.',
      icon: <BarChart3 className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/20',
      borderColor: 'group-hover:border-emerald-500/50',
      page: 'student-dashboard'
    },
    {
      title: 'Real-time Alerts',
      desc: 'Receive push notices for application status updates, calendar deadlines, and company recruiting announcements.',
      icon: <Bell className="w-5 h-5 text-rose-400" />,
      color: 'from-rose-500/20 to-red-500/20',
      borderColor: 'group-hover:border-rose-500/50',
      page: 'student-dashboard'
    },
    {
      title: 'Admin Operations',
      desc: 'Provide college admins with tools to verify student profiles, compile reports, and post announcements.',
      icon: <Shield className="w-5 h-5 text-blue-400" />,
      color: 'from-blue-500/20 to-indigo-500/20',
      borderColor: 'group-hover:border-blue-500/50',
      page: 'admin-dashboard'
    }
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: billingPeriod === 'monthly' ? '$0' : '$0',
      period: 'forever',
      desc: 'For students beginning their placement prep journey.',
      features: [
        '3 Resume scans per month',
        '2 AI Mock interviews',
        '50+ Coding challenges',
        'Company prep guidelines access'
      ],
      button: 'Start Free',
      popular: false
    },
    {
      name: 'Pro Path',
      price: billingPeriod === 'monthly' ? '$19' : '$14',
      period: billingPeriod === 'monthly' ? 'month' : 'month, billed yearly',
      desc: 'Everything you need to secure a job at top product firms.',
      features: [
        'Unlimited Resume scans & PDF exports',
        'Unlimited AI Mock interviews & audio logs',
        'Full coding question library with code compiler',
        'Premium salary insights & interview files',
        'Direct recruiter pipeline recommendation list'
      ],
      button: 'Upgrade to Pro',
      popular: true
    },
    {
      name: 'Institutional',
      price: 'Custom',
      period: 'contact sales',
      desc: 'Enterprise placement platforms for colleges & companies.',
      features: [
        'Custom student profiles verification database',
        'Full Admin placement reports & statistics dashboard',
        'Company/Recruiter hiring dashboard portal',
        'Custom domain setup & dedicated support manager'
      ],
      button: 'Contact Enterprise',
      popular: false
    }
  ];

  const faqs = [
    { q: "How accurate is the AI Resume Analyzer ATS score?", a: "Our parsing model checks resume text formatting, layout rules, and keyword densities against active vacancy postings. It provides an ATS score that aligns closely with popular screening tools like Jobscan and greenhouse." },
    { q: "Can I simulate coding rounds for specific companies?", a: "Yes, our Coding Practice section supports company-specific tags. Selecting Google, Amazon, or Zoho loads algorithmic questions frequently asked in their assessments, complete with a coding environment and evaluation test-cases." },
    { q: "How do recruiters review student mock interviews?", a: "Students can choose to make their mock interview evaluations visible to partner recruiters. Recruiters can view cumulative scores (Technical, Confidence, Communication) and play audio logs directly from their dashboard portal." },
    { q: "Is there a university deployment package?", a: "Yes, our Institutional package provides colleges with a dedicated admin system. Admins can view aggregate placement data, audit student profiles, publish announcements, and invite local recruiters to list jobs." }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100 bg-mesh-dark' : 'bg-[#f8fafc] text-slate-800 bg-mesh-light'}`}>
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 overflow-hidden px-4">
        {/* Floating gradient blobs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-indigo-500/10 blur-[100px] animate-float-slow pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px] animate-float-medium pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Future of Student Placements Starts Here.</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] font-sans"
          >
            Land Your Dream Job <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
              With AI Placement Prep
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed font-sans"
          >
            CareerForge AI is the premium all-in-one suite to optimize your ATS resume, mock video/audio interviews, practice key coding rounds, and connect with active recruiters.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => {
                setIsLoggedIn(true);
                setActivePage('student-dashboard');
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-sm font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              Get Started Free <ArrowRight className="w-4.5 h-4.5" />
            </button>
            <a
              href="#features"
              className={`w-full sm:w-auto px-8 py-3.5 rounded-xl border text-sm font-semibold hover:-translate-y-0.5 transition-all text-center ${
                isDarkMode ? 'bg-slate-900 border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-slate-200'
                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              Explore Features
            </a>
          </motion.div>

          {/* Floating graphic mockup panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="relative pt-12 max-w-4xl mx-auto"
          >
            <div className={`p-1.5 rounded-2xl border shadow-2xl overflow-hidden ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white/80 border-slate-200'
            }`}>
              <div className={`rounded-xl border h-72 md:h-[420px] flex items-center justify-center p-6 bg-cover bg-center overflow-hidden relative group ${
                isDarkMode ? 'border-slate-800 bg-[#070b13]' : 'border-slate-100 bg-[#f1f5f9]'
              }`}>
                {/* Simulated dashboard view */}
                <div className="w-full h-full flex flex-col md:flex-row gap-6 relative z-10 text-left">
                  {/* Left Column: ATS Score Circle */}
                  <div className={`w-full md:w-1/3 p-5 rounded-2xl border flex flex-col items-center justify-center gap-4 ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-150'
                  }`}>
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="56" cy="56" r="46" stroke={isDarkMode ? '#1e293b' : '#e2e8f0'} strokeWidth="8" fill="transparent" />
                        <circle cx="56" cy="56" r="46" stroke="#6366f1" strokeWidth="8" fill="transparent" strokeDasharray="289" strokeDashoffset="43" strokeLinecap="round" className="transition-all duration-1000" />
                      </svg>
                      <span className="absolute text-2xl font-bold">85%</span>
                    </div>
                    <div className="text-center">
                      <h4 className="text-xs font-bold text-slate-300">Resume ATS Score</h4>
                      <p className="text-[10px] text-emerald-400 mt-1 flex items-center justify-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Ready for shortlisting
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Chart & Interview Feedback */}
                  <div className="flex-1 flex flex-col gap-4">
                    {/* Top: Score line */}
                    <div className={`p-4 rounded-2xl border flex-1 flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-150'
                    }`}>
                      <div>
                        <div className="text-xs text-slate-400 font-medium">Placement Score Progression</div>
                        <div className="text-lg font-bold text-slate-200 mt-1">94.2 <span className="text-[10px] text-indigo-400 font-normal">Score percentile (+12% this week)</span></div>
                      </div>
                      {/* Interactive mock SVG Chart */}
                      <div className="h-20 w-full mt-4 flex items-end gap-1.5">
                        {[40, 55, 48, 62, 78, 70, 85, 92].map((height, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1 group/bar cursor-pointer">
                            <div className="text-[8px] opacity-0 group-hover/bar:opacity-100 transition-opacity bg-indigo-600 text-white rounded px-1 -mt-4 absolute">{height}%</div>
                            <div
                              style={{ height: `${height}%` }}
                              className="w-full rounded-t bg-gradient-to-t from-indigo-600/40 to-indigo-500 group-hover/bar:from-indigo-500 group-hover/bar:to-purple-500 transition-all duration-300"
                            ></div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: Interview Panel details */}
                    <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-150'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                          <Video className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold">Google SDE-1 Mock Round</h5>
                          <p className="text-[10px] text-slate-400">Feedback: Communication Excellent | Tech Stack Strong</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Passed</span>
                    </div>
                  </div>
                </div>

                {/* Fade overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b13] via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
            {/* Spotlight decoration */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURES GRID SECTION */}
      <section id="features" className="py-24 px-4 relative max-w-7xl mx-auto border-t border-slate-900/50">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Features Tailored For Success
          </h2>
          <p className="text-sm text-slate-400 font-sans leading-relaxed">
            Everything you need, built with next-gen AI tech stack. Experience tools designed to impress elite recruiters and engineering panels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => {
                setIsLoggedIn(true);
                setActivePage(feature.page);
              }}
              className={`p-6 rounded-2xl border text-left cursor-pointer transition-all hover:scale-[1.02] hover:-translate-y-1 relative overflow-hidden group glow-card ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900'
                : 'bg-white border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              {/* Feature mesh glow */}
              <div className={`absolute -right-10 -top-10 w-24 h-24 rounded-full bg-gradient-to-tr ${feature.color} blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>

              <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center border border-slate-700/30 group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-300 relative z-10">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-200 mt-4 group-hover:text-indigo-400 transition-colors relative z-10">{feature.title}</h3>
              <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed relative z-10">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PREMIUM STATISTICS & COUNTERS */}
      <section className="py-16 px-4 bg-slate-950/40 border-y border-slate-900">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { metric: '85k+', title: 'Active Students' },
            { metric: '94.2%', title: 'ATS Acceptance' },
            { metric: '420+', title: 'Partner Corporates' },
            { metric: '$126k', title: 'Average Salary Pack' }
          ].map((stat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent font-sans">
                {stat.metric}
              </div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PRICING TIERS */}
      <section id="pricing" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Flexible, Transparent Pricing</h2>
          <p className="text-sm text-slate-400">Unlock your job opportunities. Choose a path that fits your preparation speed.</p>
          
          {/* Toggle switcher */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800/80 mt-4">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors ${
                billingPeriod === 'monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors ${
                billingPeriod === 'yearly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Yearly <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded ml-0.5">Save 25%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-8 rounded-3xl border flex flex-col justify-between relative ${
                tier.popular
                  ? 'bg-slate-900 border-indigo-500/50 shadow-2xl shadow-indigo-500/10'
                  : 'bg-slate-900/40 border-slate-800/80'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-bold text-white uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" /> Most Popular
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{tier.desc}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">{tier.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/{tier.period}</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-300 border-t border-slate-800/60 pt-6">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setIsLoggedIn(true);
                  setActivePage('student-dashboard');
                }}
                className={`w-full py-3 rounded-xl text-xs font-semibold mt-8 transition-colors ${
                  tier.popular
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/10'
                    : 'bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-200'
                }`}
              >
                {tier.button}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQs ACCORDION */}
      <section className="py-24 px-4 bg-slate-950/20 border-t border-slate-900">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight">Got Questions? We Have Answers</h2>
            <p className="text-xs text-slate-400">Everything you need to know about CareerForge AI placement portal mechanics.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold hover:bg-slate-900/20 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-800/20 bg-slate-950/20">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}
