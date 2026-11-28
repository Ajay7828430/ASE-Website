import { Code2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface JoinUsPageProps {
  onOpenJoin: () => void;
}

export default function JoinUsPage({ onOpenJoin }: JoinUsPageProps) {
  return (
    <div className="space-y-24 pt-24 pb-16">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono glow-border">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Membership Open for 2026</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
          Join the Advanced Software Engineering Club
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Are you a student in the Department of Information Science and Engineering at NMIT passionate about writing scalable code and building robust software? Join us today.
        </p>

        <div className="pt-4">
          <button
            onClick={onOpenJoin}
            className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-2xl text-base shadow-xl glow-border transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Open Registration Form</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">What You Gain as a Member</h2>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Hands-on mentorship in full-stack architecture, cloud computing, and DevOps from senior student leads.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Exclusive participation and priority team formation for flagship hackathons like I-SOLVE.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Collaborative open-source projects deployed on production servers with real user traffic.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Networking with industry experts, faculty advisors, and successful alumni from NMIT ISE.</span>
              </li>
            </ul>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between bg-[#0a0d14]/80">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center glow-border">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Membership Eligibility</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Open to all undergraduate students currently enrolled in the Department of Information Science and Engineering, NMIT. Basic programming knowledge in C++, Java, or JavaScript is recommended.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                onClick={onOpenJoin}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl text-xs shadow-md transition-all"
              >
                Apply Now &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
