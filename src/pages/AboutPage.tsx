import { useState } from 'react';
import { SiteContent, TeamMember, FacultyCoordinator } from '../types';
import { ShieldCheck, Target, Eye, Award, Github, Linkedin, Twitter, Mail, Plus, Trash2, Edit3, Check } from 'lucide-react';

interface AboutPageProps {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  isAdmin: boolean;
  onOpenJoin: () => void;
}

export default function AboutPage({ content, setContent, isAdmin, onOpenJoin }: AboutPageProps) {
  const [activeDomain, setActiveDomain] = useState<'Core' | 'Technical' | 'Design & Media' | 'Operations & Logistics'>('Core');

  // Admin Editing States for Vision & Mission
  const [isEditingVision, setIsEditingVision] = useState(false);
  const [visionText, setVisionText] = useState(content.visionMission.vision);
  const [missionText, setMissionText] = useState(content.visionMission.mission);

  // Add team member modal state
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [newTeamMember, setNewTeamMember] = useState<Partial<TeamMember>>({
    name: '', role: '', domain: 'Technical', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400', github: '', linkedin: ''
  });

  const handleSaveVisionMission = (e: React.FormEvent) => {
    e.preventDefault();
    setContent({
      ...content,
      visionMission: {
        ...content.visionMission,
        vision: visionText,
        mission: missionText
      }
    });
    setIsEditingVision(false);
  };

  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamMember.name || !newTeamMember.role) return;
    const member: TeamMember = {
      id: `tm-${Date.now()}`,
      name: newTeamMember.name,
      role: newTeamMember.role,
      domain: (newTeamMember.domain as any) || 'Technical',
      image: newTeamMember.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      github: newTeamMember.github,
      linkedin: newTeamMember.linkedin
    };
    setContent({
      ...content,
      team: [...content.team, member]
    });
    setNewTeamMember({ name: '', role: '', domain: 'Technical', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' });
    setShowAddTeam(false);
  };

  const handleDeleteTeamMember = (id: string) => {
    setContent({
      ...content,
      team: content.team.filter(t => t.id !== id)
    });
  };

  const filteredTeam = content.team.filter(t => t.domain === activeDomain);

  return (
    <div className="space-y-24 pt-24 pb-16">
      {/* 1. HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono glow-border">
          About ASE • Dept of ISE, NMIT
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Engineering the Future of Software
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          The Advanced Software Engineering (ASE) club is dedicated to cultivating technical rigor, collaborative software design, and open-source contribution among students of Information Science and Engineering at NMIT.
        </p>
      </section>

      {/* 2. VISION, MISSION & OBJECTIVES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Vision, Mission & Objectives</h2>
            <p className="text-sm text-slate-400 mt-1">Our guiding principles and core strategic objectives.</p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setIsEditingVision(!isEditingVision)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
            >
              <Edit3 className="w-4 h-4" /> {isEditingVision ? 'Cancel Edit' : 'Edit Vision & Mission'}
            </button>
          )}
        </div>

        {isAdmin && isEditingVision && (
          <form onSubmit={handleSaveVisionMission} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 mb-8 space-y-4 animate-in fade-in">
            <h3 className="font-bold text-white text-sm">Update Vision & Mission</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Vision Statement</label>
              <textarea
                rows={2}
                value={visionText}
                onChange={e => setVisionText(e.target.value)}
                className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Mission Statement</label>
              <textarea
                rows={2}
                value={missionText}
                onChange={e => setMissionText(e.target.value)}
                className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Vision */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 glow-border">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {content.visionMission.vision}
            </p>
          </div>

          {/* Mission */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 glow-border">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {content.visionMission.mission}
            </p>
          </div>
        </div>

        {/* Objectives */}
        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            Core Strategic Objectives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.visionMission.objectives.map((obj, idx) => (
              <div key={idx} className="bg-[#0a0d14]/70 p-6 rounded-2xl border border-white/10 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 font-mono font-bold text-xs flex items-center justify-center border border-indigo-500/30">
                  0{idx + 1}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FACULTY COORDINATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-bold text-white tracking-tight">Faculty Leadership & Advisors</h2>
          <p className="text-sm text-slate-400">Guiding our technical initiatives and academic standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {content.faculty.map((fac) => (
            <div
              key={fac.id}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left"
            >
              <img
                src={fac.image}
                alt={fac.name}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-indigo-500/30 glow-border"
              />
              <div className="space-y-2">
                <div className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  Faculty Advisor
                </div>
                <h3 className="text-xl font-bold text-white">{fac.name}</h3>
                <p className="text-xs text-indigo-400 font-semibold">{fac.designation}</p>
                <p className="text-xs text-slate-400">{fac.department}</p>
                <div className="pt-2 flex items-center justify-center sm:justify-start gap-3 text-xs text-slate-300">
                  <a href={`mailto:${fac.email}`} className="flex items-center gap-1.5 hover:text-indigo-300">
                    <Mail className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{fac.email}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. STUDENT TEAM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Student Leadership & Domains</h2>
            <p className="text-sm text-slate-400 mt-1">Meet the students engineering ASE's initiatives.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 glass-panel p-2 rounded-2xl border border-white/10">
            {(['Core', 'Technical', 'Design & Media', 'Operations & Logistics'] as const).map((domain) => (
              <button
                key={domain}
                onClick={() => setActiveDomain(domain)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeDomain === domain
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md glow-border'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>

          {isAdmin && (
            <button
              onClick={() => setShowAddTeam(!showAddTeam)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all"
            >
              <Plus className="w-4 h-4" /> Add Member
            </button>
          )}
        </div>

        {/* Add Team Member Modal/Form (Admin) */}
        {isAdmin && showAddTeam && (
          <form onSubmit={handleAddTeamMember} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 mb-8 space-y-4 animate-in fade-in">
            <h3 className="font-bold text-white text-sm">Add Team Member</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={newTeamMember.name || ''}
                onChange={e => setNewTeamMember({ ...newTeamMember, name: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                placeholder="Role (e.g. Lead Full-Stack Architect)"
                required
                value={newTeamMember.role || ''}
                onChange={e => setNewTeamMember({ ...newTeamMember, role: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
              <select
                value={newTeamMember.domain || 'Technical'}
                onChange={e => setNewTeamMember({ ...newTeamMember, domain: e.target.value as any })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              >
                <option value="Core">Core</option>
                <option value="Technical">Technical</option>
                <option value="Design & Media">Design & Media</option>
                <option value="Operations & Logistics">Operations & Logistics</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="url"
                placeholder="Image URL (Unsplash photo link)"
                value={newTeamMember.image || ''}
                onChange={e => setNewTeamMember({ ...newTeamMember, image: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
              <input
                type="url"
                placeholder="LinkedIn Profile URL"
                value={newTeamMember.linkedin || ''}
                onChange={e => setNewTeamMember({ ...newTeamMember, linkedin: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddTeam(false)}
                className="px-4 py-2 text-xs text-slate-300 hover:bg-white/5 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-semibold"
              >
                Add Member
              </button>
            </div>
          </form>
        )}

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeam.map((member) => (
            <div
              key={member.id}
              className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 flex flex-col items-center text-center relative group"
            >
              {isAdmin && (
                <button
                  onClick={() => handleDeleteTeamMember(member.id)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors opacity-80 group-hover:opacity-100"
                  title="Delete member"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              <div className="relative mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 rounded-full object-cover border-2 border-indigo-500/40 glow-border group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#0e1017]" />
              </div>

              <h3 className="text-lg font-bold text-white">{member.name}</h3>
              <p className="text-xs text-indigo-400 font-semibold mt-1">{member.role}</p>
              <span className="text-[10px] font-mono mt-1 px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/10">
                {member.domain}
              </span>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10 w-full justify-center">
                {member.github && (
                  <a href={member.github} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {member.twitter && (
                  <a href={member.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white">
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
