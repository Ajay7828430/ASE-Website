<<<<<<< HEAD
import { Code2, Github, Linkedin, Twitter, Mail, MapPin } from 'lucide-react';
=======
import { Code2, Github, Linkedin, Instagram, Mail, MapPin } from 'lucide-react';
>>>>>>> home-ajay

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#04060a] border-t border-white/10 pt-16 pb-12 mt-24 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Col 1: Club Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center glow-border">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl text-white">ASE Club</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
<<<<<<< HEAD
              Crafting Scalable Code, Engineering Future Systems. Official student tech club of the Department of Information Science and Engineering, NMIT.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-indigo-500 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-indigo-500 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-indigo-500 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
=======
              The ASE Club at NMIT is a student-focused technical community encouraging learning, collaboration, and exploration of trending technologies.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/ase.nmit/" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-panel glass-panel-hover flex items-center justify-center text-slate-300 hover:text-white hover:border-indigo-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/ase-nmit-48b2b52b2/" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-panel glass-panel-hover flex items-center justify-center text-slate-300 hover:text-white hover:border-indigo-500 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
>>>>>>> home-ajay
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-indigo-400 transition-colors">Home Page</button>
              </li>
              <li>
<<<<<<< HEAD
                <button onClick={() => setActiveTab('about')} className="hover:text-indigo-400 transition-colors">About ASE & Team</button>
=======
                <button onClick={() => setActiveTab('about')} className="hover:text-indigo-400 transition-colors">About ASE & Teams</button>
>>>>>>> home-ajay
              </li>
              <li>
                <button onClick={() => setActiveTab('isolve')} className="hover:text-indigo-400 transition-colors">I-Solve Flagship Event</button>
              </li>
              <li>
<<<<<<< HEAD
                <button onClick={() => setActiveTab('join')} className="hover:text-indigo-400 transition-colors">Join Club / Membership</button>
=======
                <button onClick={() => setActiveTab('join')} className="hover:text-indigo-400 transition-colors">Join Club</button>
>>>>>>> home-ajay
              </li>
            </ul>
          </div>

<<<<<<< HEAD
          {/* Col 3: Affiliation */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Institution</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                <span>Department of Information Science & Engineering, Nitte Meenakshi Institute of Technology, Yelahanka, Bengaluru - 560064</span>
=======
          {/* Col 3: Affiliation & Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">9. Contact & Social</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                <span>Dept. of Information Science & Engineering, NMIT, Yelahanka, Bengaluru - 560064</span>
>>>>>>> home-ajay
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>ase.ise@nmit.ac.in</span>
              </li>
<<<<<<< HEAD
=======
              <li className="text-xs text-slate-400">
                Contact Person: <strong className="text-slate-200">Deepika K M</strong> (Faculty Advisor)
              </li>
>>>>>>> home-ajay
            </ul>
          </div>

          {/* Col 4: Flagship Partner */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Flagship Showcase</h3>
<<<<<<< HEAD
            <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wide">Featured Event</div>
              <div className="font-bold text-white text-sm">I-SOLVE 24H Hackathon</div>
              <p className="text-xs text-slate-400">In association with Bengaluru Traffic Police & IEEE CS/IT Society.</p>
=======
            <div className="glass-panel glass-panel-hover p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wide">Featured Event</div>
              <div className="font-bold text-white text-sm">I-SOLVE 24H Hackathon</div>
              <p className="text-xs text-slate-400">In association with Bengaluru Traffic Police & IEEE CS/IT.</p>
>>>>>>> home-ajay
              <button
                onClick={() => setActiveTab('isolve')}
                className="text-xs font-semibold text-indigo-300 hover:text-white underline underline-offset-4"
              >
                Explore I-Solve &rarr;
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Advanced Software Engineering Club, NMIT. All rights reserved.</p>
          <div className="flex items-center gap-6">
<<<<<<< HEAD
            <span>Crafting Scalable Code</span>
            <span>•</span>
            <span>Engineering Future Systems</span>
=======
            <span>Official Instagram: @ase.nmit</span>
            <span>•</span>
            <span>Official LinkedIn: ase-nmit</span>
>>>>>>> home-ajay
          </div>
        </div>
      </div>
    </footer>
  );
}
