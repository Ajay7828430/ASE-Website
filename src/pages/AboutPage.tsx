import React, { useState } from 'react';
import { SiteContent, TeamMember } from '../types';
import { ShieldCheck, Target, Eye, Award, Mail, Plus, Trash2, Edit3, Check, Users, BookOpen } from 'lucide-react';

interface AboutPageProps {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  isAdmin: boolean;
  onOpenJoin: () => void;
}

export default function AboutPage({ content, setContent, isAdmin, onOpenJoin }: AboutPageProps) {
  const domainsList = ['Core', 'Tech', 'PR and Marketing', 'Media', 'Design', 'Documentation', 'Research'] as const;
  const [activeDomain, setActiveDomain] = useState<typeof domainsList[number]>('Core');

  // Admin Editing States
  const [isEditingClub, setIsEditingClub] = useState(false);
  const [introText, setIntroText] = useState(content.visionMission.introduction);
  const [visionText, setVisionText] = useState(content.visionMission.vision);
  const [missionText, setMissionText] = useState(content.visionMission.mission);

  // Add Member Modal State
  const [showAddMember, setShowAddMember] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [savingMember, setSavingMember] = useState(false);
  const [teamError, setTeamError] = useState('');
  const [newMember, setNewMember] = useState<Partial<TeamMember>>({
    name: '', role: 'MEMBER', domain: 'Tech', dept: 'ISE', year: '2'
  });

  const handleSaveClubInfo = (e: React.FormEvent) => {
    e.preventDefault();
    setContent({
      ...content,
      visionMission: {
        ...content.visionMission,
        introduction: introText,
        vision: visionText,
        mission: missionText
      }
    });
    setIsEditingClub(false);
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.role) return;
    const member = {
      name: newMember.name,
      role: newMember.role,
      domain: newMember.domain || activeDomain,
      dept: newMember.dept || 'ISE',
      year: newMember.year || '2'
    };

    setSavingMember(true);
    setTeamError('');
    try {
      const response = await fetch(editingMemberId ? `/api/about/team/${encodeURIComponent(editingMemberId)}` : '/api/about/team', {
        method: editingMemberId ? 'PUT' : 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not save this team member.');

      setContent((current) => ({
        ...current,
        team: editingMemberId
          ? current.team.map((teamMember) => teamMember.id === editingMemberId ? result : teamMember)
          : [...current.team, result],
      }));
      setNewMember({ name: '', role: 'MEMBER', domain: activeDomain, dept: 'ISE', year: '2' });
      setEditingMemberId(null);
      setShowAddMember(false);
    } catch (requestError) {
      setTeamError(requestError instanceof Error ? requestError.message : 'Could not save this team member.');
    } finally {
      setSavingMember(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    setTeamError('');
    try {
      const response = await fetch(`/api/about/team/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not delete this team member.');
      setContent((current) => ({ ...current, team: current.team.filter((member) => member.id !== id) }));
    } catch (requestError) {
      setTeamError(requestError instanceof Error ? requestError.message : 'Could not delete this team member.');
    }
  };

  const beginAddMember = (domain: TeamMember['domain']) => {
    setActiveDomain(domain);
    setNewMember({ name: '', role: 'MEMBER', domain, dept: 'ISE', year: '2' });
    setEditingMemberId(null);
    setTeamError('');
    setShowAddMember(true);
  };

  const beginEditMember = (member: TeamMember) => {
    setActiveDomain(member.domain);
    setNewMember({ ...member });
    setEditingMemberId(member.id);
    setTeamError('');
    setShowAddMember(true);
  };

  const closeMemberForm = () => {
    setShowAddMember(false);
    setEditingMemberId(null);
  };

  const memberForm = isAdmin && showAddMember && (
    <form onSubmit={handleAddMember} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 space-y-4 animate-in fade-in">
      <h3 className="font-bold text-white text-sm">
        {editingMemberId ? 'Edit' : 'Add'} Member to {newMember.domain || activeDomain}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <input
          type="text"
          placeholder="Full Name"
          required
          value={newMember.name || ''}
          onChange={event => setNewMember({ ...newMember, name: event.target.value })}
          className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
        />
        <input
          type="text"
          placeholder="Role (e.g. MEMBER or Domain Lead)"
          required
          value={newMember.role || ''}
          onChange={event => setNewMember({ ...newMember, role: event.target.value })}
          className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
        />
        <input
          type="text"
          placeholder="Dept (e.g. ISE, CSE)"
          required
          value={newMember.dept || ''}
          onChange={event => setNewMember({ ...newMember, dept: event.target.value })}
          className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
        />
        <input
          type="text"
          placeholder="Year (e.g. 1, 2, 3)"
          required
          value={newMember.year || ''}
          onChange={event => setNewMember({ ...newMember, year: event.target.value })}
          className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
        />
        <select
          aria-label="Team domain"
          value={newMember.domain || activeDomain}
          onChange={event => setNewMember({ ...newMember, domain: event.target.value as TeamMember['domain'] })}
          className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
        >
          {domainsList.map((domain) => <option key={domain} value={domain}>{domain}</option>)}
        </select>
      </div>
      {teamError && <p role="alert" className="text-xs text-rose-300">{teamError}</p>}
      <div className="flex justify-end gap-3">
        <button type="button" onClick={closeMemberForm} className="px-4 py-2 text-xs text-slate-300 hover:bg-white/5 rounded-xl">
          Cancel
        </button>
        <button type="submit" disabled={savingMember} className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-semibold btn-pop disabled:opacity-50">
          {savingMember ? 'Saving…' : editingMemberId ? 'Save Changes' : 'Add Member'}
        </button>
      </div>
    </form>
  );

  const filteredTeam = content.team.filter(t => t.domain === activeDomain);

  return (
    <div className="space-y-20 pt-24 pb-16">
      {/* 1. Club Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel glass-panel-hover p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full filter blur-3xl pointer-events-none" />
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono glow-border">
              About ASE Club • NMIT ISE
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Club Introduction
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-4xl">
              {content.visionMission.introduction}
            </p>
            {isAdmin && (
              <button
                onClick={() => setIsEditingClub(!isEditingClub)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold btn-pop flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" /> {isEditingClub ? 'Close Editor' : 'Edit Club Introduction & Vision'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Admin Editor Modal/Box */}
      {isAdmin && isEditingClub && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSaveClubInfo} className="glass-panel p-8 rounded-3xl border border-indigo-500/50 space-y-6 animate-in fade-in">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" /> Admin Club Info Editor
            </h3>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Club Introduction</label>
              <textarea
                rows={3}
                value={introText}
                onChange={e => setIntroText(e.target.value)}
                className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>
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
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-xs font-semibold btn-pop flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>
        </section>
      )}

      {/* 2. Vision, Mission & Objectives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 glow-border">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">2.2 Vision</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {content.visionMission.vision}
            </p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 glow-border">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">2.3 Mission</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {content.visionMission.mission}
            </p>
          </div>
        </div>

        <div className="glass-panel glass-panel-hover p-8 sm:p-12 rounded-3xl border border-white/10 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            2.4 Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.visionMission.objectives.map((obj, idx) => (
              <div key={idx} className="bg-[#0a0d14]/70 p-5 rounded-2xl border border-white/10 flex items-start gap-3 glass-panel-hover">
                <span className="w-6 h-6 rounded-lg bg-indigo-600/20 text-indigo-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-indigo-500/30">
                  {idx + 1}
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Faculty Coordinator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">3. Faculty Coordinator</h2>
            <p className="text-sm text-slate-400 mt-1">Official faculty advisor for the ASE Club.</p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 max-w-3xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-indigo-400">
                    <th className="pb-3 pr-4">Field</th>
                    <th className="pb-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {content.faculty.map((fac) => (
                    <React.Fragment key={fac.id}>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3.5 pr-4 font-semibold text-white">Name</td>
                        <td className="py-3.5 text-slate-200 font-bold">{fac.name}</td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3.5 pr-4 font-semibold text-white">Designation</td>
                        <td className="py-3.5 text-slate-300">{fac.designation}</td>
                      </tr>
                      <tr className="hover:bg-white/5 transition-colors">
                        <td className="py-3.5 pr-4 font-semibold text-white">Department</td>
                        <td className="py-3.5 text-slate-300">{fac.department}</td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Committee */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Core Committee</h2>
            <p className="text-sm text-slate-400 mt-1">The core committee coordinates the club’s activities, events and student participation.</p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => showAddMember && activeDomain === 'Core' ? closeMemberForm() : beginAddMember('Core')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold btn-pop flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> {showAddMember && activeDomain === 'Core' ? 'Close Form' : 'Add Core Committee Member'}
            </button>
          )}

          {activeDomain === 'Core' && memberForm}
          {activeDomain === 'Core' && teamError && !showAddMember && <p role="alert" className="text-xs text-rose-300">{teamError}</p>}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.team.filter(t => t.domain === 'Core').map((member) => (
              <div key={member.id} className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 space-y-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-extrabold text-xl flex items-center justify-center mx-auto glow-border">
                  {member.name.slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold mt-1">
                    {member.role}
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-center gap-4 text-xs text-slate-400">
                  <span>Dept: <strong className="text-white">{member.dept}</strong></span>
                  <span>•</span>
                  <span>Year: <strong className="text-white">{member.year}</strong></span>
                </div>
                {isAdmin && (
                  <div className="flex justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => beginEditMember(member)}
                      className="p-2 rounded-lg bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 transition-colors"
                      aria-label={`Edit ${member.name}`}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteMember(member.id)}
                      className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                      aria-label={`Delete ${member.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Domains & Domain Teams */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">5. Domains & Domain Teams</h2>
            <p className="text-sm text-slate-400 mt-1">Explore student teams across Tech, PR & Marketing, Media, Design, Documentation, and Research.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 glass-panel p-2 rounded-2xl border border-white/10">
            {domainsList.map((domain) => (
              <button
                key={domain}
                onClick={() => {
                  setActiveDomain(domain);
                  if (!editingMemberId) setNewMember((current) => ({ ...current, domain }));
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold btn-pop ${
                  activeDomain === domain
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md glow-border'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        {isAdmin && (
          <div className="flex justify-end">
            <button
              onClick={() => showAddMember && activeDomain !== 'Core' ? closeMemberForm() : beginAddMember(activeDomain)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold btn-pop flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> {showAddMember && activeDomain !== 'Core' ? 'Close Form' : `Add Team Member to ${activeDomain}`}
            </button>
          </div>
        )}

        {activeDomain !== 'Core' && memberForm}
        {activeDomain !== 'Core' && teamError && !showAddMember && <p role="alert" className="text-xs text-rose-300">{teamError}</p>}

        {/* Domain Members Table / Grid */}
        <div className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              {activeDomain} Domain Team
            </h3>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {filteredTeam.length} Members
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-indigo-400">
                  <th className="pb-3 px-4">Team Member</th>
                  <th className="pb-3 px-4">Role</th>
                  <th className="pb-3 px-4">Dept.</th>
                  <th className="pb-3 px-4">Year</th>
                  {isAdmin && <th className="pb-3 px-4 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTeam.map((member) => (
                  <tr key={member.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-white flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-blue-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {member.name.slice(0, 2)}
                      </div>
                      <span>{member.name}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`text-xs font-mono px-2.5 py-1 rounded-md ${
                        member.role.toLowerCase().includes('lead')
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-white/5 text-slate-300 border border-white/10'
                      }`}>
                        {member.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-slate-300">{member.dept}</td>
                    <td className="py-4 px-4 font-mono text-slate-300">{member.year}</td>
                    {isAdmin && (
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => beginEditMember(member)}
                          className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 transition-colors"
                          aria-label={`Edit ${member.name}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteMember(member.id)}
                          className="ml-1 p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                          aria-label={`Delete ${member.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
