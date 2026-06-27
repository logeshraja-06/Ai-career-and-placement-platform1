import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Sparkles, ArrowRight, Key, ShieldCheck } from 'lucide-react';
import { Github, Chrome } from '../components/BrandIcons';

export default function Auth({ setActivePage, setIsLoggedIn, setUserRole }) {
  // 'login' | 'signup' | 'forgot' | 'otp' | 'verification'
  const [view, setView] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('student'); // Default role register
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate authentication pipeline
    setTimeout(() => {
      setLoading(false);
      if (view === 'login') {
        setIsLoggedIn(true);
        setUserRole(role);
        if (role === 'student') setActivePage('student-dashboard');
        else if (role === 'recruiter') setActivePage('recruiter-portal');
        else if (role === 'admin') setActivePage('admin-dashboard');
      } else if (view === 'signup') {
        setView('otp');
      } else if (view === 'otp') {
        setView('verification');
        setTimeout(() => {
          setIsLoggedIn(true);
          setUserRole(role);
          if (role === 'student') setActivePage('student-dashboard');
          else if (role === 'recruiter') setActivePage('recruiter-portal');
          else if (role === 'admin') setActivePage('admin-dashboard');
        }, 1500);
      }
    }, 1000);
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative py-12">
      {/* Mesh highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-md p-8 shadow-2xl relative z-10"
      >
        {/* Brand header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Sparkles className="w-5.5 h-5.5 text-white" />
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {view === 'login' && 'Welcome Back'}
            {view === 'signup' && 'Create Your Account'}
            {view === 'forgot' && 'Reset Password'}
            {view === 'otp' && 'Verify OTP'}
            {view === 'verification' && 'Verifying Email'}
          </h2>
          <p className="text-xs text-slate-400">
            {view === 'login' && 'Sign in to access your placement prep panel.'}
            {view === 'signup' && 'Get started with our AI placement analyzer.'}
            {view === 'forgot' && 'Enter your email to request recovery pin.'}
            {view === 'otp' && 'Enter the 4-digit code sent to your inbox.'}
            {view === 'verification' && 'Configuring secure account credentials.'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {view === 'login' && (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <Mail className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <Lock className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* View Selector (Student vs Recruiter vs Admin simulation) */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Login As</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 'student', label: 'Student' },
                    { val: 'recruiter', label: 'Recruiter' },
                    { val: 'admin', label: 'Admin' }
                  ].map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setRole(item.val)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                        role === item.val
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <input type="checkbox" className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0" />
                  Remember me
                </label>
                <button type="button" onClick={() => setView('forgot')} className="text-indigo-400 hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-xs font-semibold text-white hover:from-indigo-600 hover:to-purple-700 transition-colors shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </motion.form>
          )}

          {view === 'signup' && (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-650"
                  />
                  <User className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">University Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <Mail className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Create Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <Lock className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Register As</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { val: 'student', label: 'Student' },
                    { val: 'recruiter', label: 'Recruiter' }
                  ].map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setRole(item.val)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                        role === item.val
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-xs font-semibold text-white hover:from-indigo-600 hover:to-purple-700 transition-colors shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
              >
                {loading ? 'Creating...' : 'Create Account'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </motion.form>
          )}

          {view === 'forgot' && (
            <motion.form
              key="forgot"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={(e) => {
                e.preventDefault();
                setView('otp');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Registered Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                  <Mail className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-xs font-semibold text-white hover:from-indigo-600 hover:to-purple-700 transition-colors shadow-lg"
              >
                Send Verification PIN
              </button>

              <button type="button" onClick={() => setView('login')} className="w-full text-center text-xs text-slate-400 hover:underline">
                Back to Login
              </button>
            </motion.form>
          )}

          {view === 'otp' && (
            <motion.form
              key="otp"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="flex items-center justify-center gap-3">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={data}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    className="w-12 h-12 bg-slate-950 border border-slate-800 focus:border-indigo-500 text-center rounded-xl text-lg font-bold text-slate-100 focus:outline-none"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-xs font-semibold text-white hover:from-indigo-600 hover:to-purple-700 transition-colors shadow-lg"
              >
                Verify Code
              </button>

              <div className="text-center text-xs text-slate-400">
                Didn't receive code?{' '}
                <button type="button" className="text-indigo-400 hover:underline">
                  Resend Pin
                </button>
              </div>
            </motion.form>
          )}

          {view === 'verification' && (
            <motion.div
              key="verification"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-6 text-center space-y-4"
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <ShieldCheck className="w-6 h-6 text-indigo-400 absolute top-4 left-4" />
              </div>
              <p className="text-xs text-slate-300">Creating your secure dashboard profiles...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Social logins */}
        {['login', 'signup'].includes(view) && (
          <div className="mt-6 pt-6 border-t border-slate-800/40 space-y-4">
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-850"></div>
              <span className="flex-shrink mx-4 text-[10px] text-slate-500 font-bold uppercase tracking-wider">Or continue with</span>
              <div className="flex-grow border-t border-slate-850"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsLoggedIn(true);
                  setUserRole(role);
                  if (role === 'student') setActivePage('student-dashboard');
                  else if (role === 'recruiter') setActivePage('recruiter-portal');
                  else if (role === 'admin') setActivePage('admin-dashboard');
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-xs font-semibold text-slate-350 hover:bg-slate-900 transition-colors"
              >
                <Chrome className="w-4 h-4 text-rose-500" />
                Google
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsLoggedIn(true);
                  setUserRole(role);
                  if (role === 'student') setActivePage('student-dashboard');
                  else if (role === 'recruiter') setActivePage('recruiter-portal');
                  else if (role === 'admin') setActivePage('admin-dashboard');
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-xs font-semibold text-slate-350 hover:bg-slate-900 transition-colors"
              >
                <Github className="w-4 h-4 text-white" />
                GitHub
              </button>
            </div>
          </div>
        )}

        {/* Toggle between login and register */}
        {['login', 'signup'].includes(view) && (
          <div className="text-center text-xs text-slate-400 mt-6">
            {view === 'login' ? (
              <>
                Don't have an account?{' '}
                <button onClick={() => setView('signup')} className="text-indigo-400 hover:underline">
                  Sign up free
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button onClick={() => setView('login')} className="text-indigo-400 hover:underline">
                  Log in
                </button>
              </>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
