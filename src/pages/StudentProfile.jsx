import { User, Mail, Globe, Plus, Trash, Check, Sparkles, Award } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

export default function StudentProfile({ isDarkMode }) {
  const [skills, setSkills] = useState(['React', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Python', 'C++']);
  const [newSkill, setNewSkill] = useState('');
  
  const [github, setGithub] = useState('https://github.com/johndoe');
  const [linkedin, setLinkedin] = useState('https://linkedin.com/in/johndoe');
  const [portfolio, setPortfolio] = useState('https://johndoe.dev');

  const [saved, setSaved] = useState(false);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim() || skills.includes(newSkill.trim())) return;
    setSkills([...skills, newSkill.trim()]);
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* HEADER */}
      <div className="text-left space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Student Portfolio Editor</h1>
        <p className="text-xs text-slate-400">Configure your professional details. This data is indexed by search engines and recruiter filters in the portal.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* LEFT COLUMN: CORE INFO & LINKS */}
        <div className="space-y-6 lg:col-span-1">
          {/* Avatar card */}
          <div className={`p-6 rounded-3xl border text-center ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          } flex flex-col items-center justify-center gap-4`}>
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-extrabold">
              JD
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">John Doe</h3>
              <p className="text-[10px] text-slate-400 mt-1">Computer Science & Engineering</p>
              <p className="text-[10px] text-slate-500 mt-0.5">University placement reference: #2026CSE094</p>
            </div>
          </div>

          {/* Social Links */}
          <div className={`p-6 rounded-3xl border text-left space-y-4 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Social Links</h3>
            
            <div className="space-y-3.5">
              {/* GitHub */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Github className="w-3.5 h-3.5 text-slate-400" /> GitHub URL
                </label>
                <input
                  type="text"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 px-3 text-xs text-slate-250 focus:outline-none transition-all"
                />
              </div>

              {/* LinkedIn */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-indigo-400" /> LinkedIn URL
                </label>
                <input
                  type="text"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 px-3 text-xs text-slate-250 focus:outline-none transition-all"
                />
              </div>

              {/* Portfolio */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-sky-400" /> Portfolio Website
                </label>
                <input
                  type="text"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 px-3 text-xs text-slate-250 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAILED INFO (SKILLS, EXPERIENCE) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Skills Management */}
          <div className={`p-6 rounded-3xl border text-left space-y-4.5 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Skills & Core Competencies</h3>
            
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div key={skill} className="flex items-center gap-1.5 text-xs py-1.5 px-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                  <span>{skill}</span>
                  <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-slate-500 hover:text-rose-450 transition-colors">
                    <Trash className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add skill (e.g. Docker, AWS)"
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 px-3 text-xs text-slate-250 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Academic & Experience Details */}
          <div className={`p-6 rounded-3xl border text-left space-y-4 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Education & Academic Marks</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Degree College</label>
                <input
                  type="text"
                  defaultValue="Stanford University of Technology"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cumulative CGPA</label>
                <input
                  type="text"
                  defaultValue="9.21 / 10.0"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-slate-200 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Projects List */}
          <div className={`p-6 rounded-3xl border text-left space-y-4.5 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Projects Descriptions</h3>
            
            <div className="space-y-3.5">
              {[
                { title: 'AI Concurrency Database Middleware', desc: 'Engineered high-performance SQL queue parser using Redis, boosting response concurrency by 40%.' },
                { title: 'Interactive React Code Playground', desc: 'Developed client-side compiling UI sandbox integrated with Docker testing runners.' }
              ].map((proj, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-slate-850 bg-slate-950/20 space-y-2 relative">
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> {proj.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Save Action */}
          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-xl text-white shadow-lg transition-colors flex items-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" /> Changes Saved
                </>
              ) : (
                'Save Profile Configuration'
              )}
            </button>
          </div>

        </div>

      </form>
    </div>
  );
}
