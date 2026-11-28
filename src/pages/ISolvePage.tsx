import { ArrowRight, Calendar, MapPin, Award, Users, Shield, Sparkles, Terminal } from 'lucide-react';

interface ISolvePageProps {
  onOpenJoin: () => void;
}

export default function ISolvePage({ onOpenJoin }: ISolvePageProps) {
  return (
    <div className="space-y-24 pt-24 pb-16">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass-panel glass-panel-hover p-8 sm:p-16 rounded-3xl border border-indigo-500/40 overflow-hidden glow-border">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/60 via-blue-900/20 to-transparent pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Flagship 24-Hour Offline Hackathon</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
                I-SOLVE <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">2026</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                The premier annual coding and engineering challenge hosted by ASE Club at Nitte Meenakshi Institute of Technology. Bringing together 500+ builders to solve real-world urban, traffic, and technological problems.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://i-solve-final.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-7 py-3.5 rounded-2xl text-sm shadow-xl glow-border flex items-center gap-2 transition-all hover:scale-105"
                >
                  <span>Official I-Solve Website</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={onOpenJoin}
                  className="glass-panel hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-2xl text-sm border border-white/15 transition-all"
                >
                  Register via ASE
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 rounded-2xl border border-white/10 text-center space-y-2">
                <div className="text-3xl font-extrabold text-indigo-400">24 Hours</div>
                <div className="text-xs text-slate-400">Non-Stop Coding</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-white/10 text-center space-y-2">
                <div className="text-3xl font-extrabold text-emerald-400">₹50,000+</div>
                <div className="text-xs text-slate-400">Cash Prize Pool</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-white/10 text-center space-y-2 col-span-2">
                <div className="text-3xl font-extrabold text-blue-400">500+</div>
                <div className="text-xs text-slate-400">Student Hackers & Innovators</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Association Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400">In Association With Elite Partners</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <Shield className="w-6 h-6 text-indigo-400 shrink-0" />
            <span className="font-bold text-white text-sm">Bengaluru Traffic Police (BTP)</span>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <Terminal className="w-6 h-6 text-blue-400 shrink-0" />
            <span className="font-bold text-white text-sm">IEEE Computer Society NMIT</span>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center justify-center gap-3">
            <Award className="w-6 h-6 text-cyan-400 shrink-0" />
            <span className="font-bold text-white text-sm">IEEE GRSS Society NMIT</span>
          </div>
        </div>
      </section>

      {/* Event Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-white tracking-tight">Problem Statement Tracks</h2>
          <p className="text-sm text-slate-400">Build innovative solutions tackling real civic and industrial challenges.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center glow-border font-bold">
              01
            </div>
            <h3 className="text-xl font-bold text-white">Smart Urban Mobility & Traffic</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Real-time congestion analytics, automated signal coordination, and intelligent parking guidance systems in partnership with Bengaluru Traffic Police.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center glow-border font-bold">
              02
            </div>
            <h3 className="text-xl font-bold text-white">Cloud & Open Source Tools</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Scalable backend microservices, developer productivity utilities, and high-performance distributed systems.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center glow-border font-bold">
              03
            </div>
            <h3 className="text-xl font-bold text-white">AI & Machine Learning Solutions</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Applied computer vision, LLM integration, and predictive modeling for automated incident reporting and civic safety.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
