import { Sparkles, Send } from 'lucide-react';
import { Github, Linkedin, Twitter, Youtube } from './BrandIcons';

export default function Footer({ setActivePage }) {
  return (
    <footer className="border-t border-slate-900 bg-slate-950/80 backdrop-blur-md py-16 px-4 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 relative z-10">
        {/* Brand column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage('landing')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              CareerForge AI
            </span>
          </div>
          <p className="text-sm text-slate-400 max-w-sm font-sans leading-relaxed">
            The Future of Student Placements Starts Here. We empower institutions and students with enterprise-grade AI interview prep, coding simulators, and ATS analytics.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: <Twitter className="w-4 h-4" />, href: "#" },
              { icon: <Github className="w-4 h-4" />, href: "#" },
              { icon: <Linkedin className="w-4 h-4" />, href: "#" },
              { icon: <Youtube className="w-4 h-4" />, href: "#" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-8 h-8 rounded-lg border border-slate-800 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all hover:scale-105"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links columns */}
        <div>
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">Platform</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            {['AI Resume Score', 'Mock Interviews', 'Coding Hub', 'Company Prepare', 'Placement Board'].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-indigo-400 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">Resources</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            {['ATS Best Practices', 'FAANG Guides', 'Student Success', 'API Docs', 'Support Helpdesk'].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-indigo-400 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscribe column */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">Newsletter</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Get the latest hiring guides, interview trends, and feature updates.
          </p>
          <div className="relative">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 pr-10 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-500"
            />
            <button className="absolute right-1 top-1 bottom-1 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-500 transition-colors">
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 relative z-10 gap-4">
        <p>© {new Date().getFullYear()} CareerForge AI. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
