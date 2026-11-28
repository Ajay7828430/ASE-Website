import { useState } from 'react';
import ThreeHero from '../components/ThreeHero';
import { SiteContent, Announcement, EventItem } from '../types';
import { ArrowRight, Calendar, MapPin, Sparkles, Plus, Trash2, Edit3, Check, Award, Users, Terminal } from 'lucide-react';

interface HomePageProps {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  isAdmin: boolean;
  setActiveTab: (tab: string) => void;
  onOpenJoin: () => void;
}

export default function HomePage({ content, setContent, isAdmin, setActiveTab, onOpenJoin }: HomePageProps) {
  // Admin Editing States
  const [editingAnnouncement, setEditingAnnouncement] = useState<string | null>(null);
  const [newAnnouncement, setNewAnnouncement] = useState<Partial<Announcement>>({
    title: '', description: '', date: '', category: 'Hackathon'
  });
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false);

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<EventItem>>({
    title: '', date: '', description: '', status: 'Upcoming', category: 'Technical Workshop', location: ''
  });

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.title || !newAnnouncement.description) return;
    const item: Announcement = {
      id: `ann-${Date.now()}`,
      title: newAnnouncement.title,
      description: newAnnouncement.description,
      date: newAnnouncement.date || 'TBA',
      category: (newAnnouncement.category as any) || 'General',
      linkText: 'Learn More'
    };
    setContent({
      ...content,
      announcements: [item, ...content.announcements]
    });
    setNewAnnouncement({ title: '', description: '', date: '', category: 'Hackathon' });
    setShowAddAnnouncement(false);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setContent({
      ...content,
      announcements: content.announcements.filter(a => a.id !== id)
    });
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.description) return;
    const item: EventItem = {
      id: `evt-${Date.now()}`,
      title: newEvent.title,
      date: newEvent.date || 'TBA',
      description: newEvent.description,
      status: (newEvent.status as any) || 'Upcoming',
      category: newEvent.category || 'Workshop',
      location: newEvent.location || 'NMIT Campus'
    };
    setContent({
      ...content,
      events: [...content.events, item]
    });
    setNewEvent({ title: '', date: '', description: '', status: 'Upcoming', category: 'Technical Workshop', location: '' });
    setShowAddEvent(false);
  };

  const handleDeleteEvent = (id: string) => {
    setContent({
      ...content,
      events: content.events.filter(e => e.id !== id)
    });
  };

  return (
    <div className="space-y-24 pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono glow-border">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span style={{ color: '#c6fea3' }}>Advanced Software Engineering Club • NMIT</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Crafting Scalable Code, <br />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent glow-text">
                Engineering Future Systems.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The official student technology club of the Department of Information Science and Engineering, Nitte Meenakshi Institute of Technology (NMIT), Bengaluru. Building elite developers, cloud architects, and hackathon champions.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => setActiveTab('isolve')}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-7 py-3.5 rounded-2xl text-sm shadow-xl glow-border transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenJoin}
                className="glass-panel hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-2xl text-sm border border-white/15 transition-all hover:scale-105"
              >
                Join ASE Club
              </button>
            </div>

            {isAdmin && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs inline-block">
                ✨ Master Mode active: You can add/remove announcements and events below!
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 rounded-full filter blur-3xl -z-10 animate-pulse-glow" />
            <div className="w-full">
              <ThreeHero />
            </div>
          </div>
        </div>
      </section>

      {/* 2. LATEST ANNOUNCEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <Terminal className="w-6 h-6 text-indigo-400" />
              Latest Announcements
            </h2>
            <p className="text-sm text-slate-400 mt-1">Stay updated with club circulars, hackathons, and deadlines.</p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setShowAddAnnouncement(!showAddAnnouncement)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all"
            >
              <Plus className="w-4 h-4" /> Add Announcement
            </button>
          )}
        </div>

        {/* Add Announcement Form (Admin) */}
        {isAdmin && showAddAnnouncement && (
          <form onSubmit={handleAddAnnouncement} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 mb-8 space-y-4 animate-in fade-in">
            <h3 className="font-bold text-white text-sm">Create New Announcement</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Announcement Title"
                required
                value={newAnnouncement.title || ''}
                onChange={e => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                placeholder="Date or Deadline (e.g. March 15)"
                value={newAnnouncement.date || ''}
                onChange={e => setNewAnnouncement({ ...newAnnouncement, date: e.target.value })}
                className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>
            <textarea
              placeholder="Detailed description..."
              required
              rows={2}
              value={newAnnouncement.description || ''}
              onChange={e => setNewAnnouncement({ ...newAnnouncement, description: e.target.value })}
              className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddAnnouncement(false)}
                className="px-4 py-2 text-xs text-slate-300 hover:bg-white/5 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-semibold"
              >
                Publish Announcement
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.announcements.map((item) => (
            <div
              key={item.id}
              className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 flex flex-col justify-between relative group"
            >
              {isAdmin && (
                <button
                  onClick={() => handleDeleteAnnouncement(item.id)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors opacity-80 group-hover:opacity-100"
                  title="Delete announcement"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="space-y-3">
                <div className="flex items-center justify-between pr-8">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <div className="pt-6 mt-4 border-t border-white/10">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    <span>{item.linkText || 'Learn More'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT ASE PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel glass-panel-hover p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/10 rounded-full filter blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono">
                Department of ISE, NMIT
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Architecting Excellence in Software Engineering
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Advanced Software Engineering (ASE) is the premier technical club operating under the Department of Information Science and Engineering at Nitte Meenakshi Institute of Technology. We provide rigorous training in full-stack engineering, cloud systems, distributed databases, and competitive hackathons.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl text-xs border border-white/15 transition-all flex items-center gap-2 btn-pop"
                >
                  <span>Read Full About & Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/10 text-center space-y-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto glow-border">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-2xl font-extrabold text-white">450+</div>
                <div className="text-xs text-slate-400">Active Members & Alumni</div>
              </div>

              <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/10 text-center space-y-2">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto glow-border">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-2xl font-extrabold text-white">24H+</div>
                <div className="text-xs text-slate-400">Flagship Hackathons</div>
              </div>

              <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/10 text-center space-y-2 col-span-2">
                <div className="text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">ISE Department NMIT</div>
                <p className="text-xs text-slate-300">Yelahanka, Bengaluru • NAAC 'A+' Accredited Institution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. I-SOLVE FLAGSHIP SHOWCASE & UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* I-Solve Banner */}
        <div className="relative glass-panel glass-panel-hover rounded-3xl p-8 sm:p-12 border border-indigo-500/40 overflow-hidden glow-border">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/40 via-blue-900/20 to-transparent pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono">
                🏆 Flagship 24-Hour Offline Hackathon
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                I-SOLVE 2026
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                The grand inter-collegiate coding championship hosted by ASE Club in association with Bengaluru Traffic Police (BTP), IEEE CS/IT Society, and IEEE GRSS NMIT.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-slate-300">
                  📍 NMIT Campus, Bengaluru
                </span>
                <span className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-slate-300">
                  📅 March 15 - 16, 2026
                </span>
                <span className="text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-lg text-emerald-300">
                  🎁 ₹50,000+ Prize Pool
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 justify-center">
              <button
                onClick={() => setActiveTab('isolve')}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-6 py-3.5 rounded-2xl text-sm shadow-xl glow-border text-center transition-all hover:scale-105"
              >
                View I-Solve Showcase
              </button>
              <a
                href="https://i-solve-final.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="glass-panel hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-2xl text-sm border border-white/15 text-center transition-all"
              >
                Official Sponsor Link &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Upcoming Events Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Upcoming Events & Bootcamps</h2>
              <p className="text-sm text-slate-400 mt-1">Join our hands-on workshops, seminars, and technical sessions.</p>
            </div>
            {isAdmin && (
              <button
                onClick={() => setShowAddEvent(!showAddEvent)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md transition-all"
              >
                <Plus className="w-4 h-4" /> Add Event
              </button>
            )}
          </div>

          {/* Add Event Form (Admin) */}
          {isAdmin && showAddEvent && (
            <form onSubmit={handleAddEvent} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 mb-8 space-y-4 animate-in fade-in">
              <h3 className="font-bold text-white text-sm">Create New Event</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Event Title"
                  required
                  value={newEvent.title || ''}
                  onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Date (e.g. April 18, 2026)"
                  required
                  value={newEvent.date || ''}
                  onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                  className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Location / Venue"
                  value={newEvent.location || ''}
                  onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
                  className="bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                />
              </div>
              <textarea
                placeholder="Event description..."
                required
                rows={2}
                value={newEvent.description || ''}
                onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
                className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddEvent(false)}
                  className="px-4 py-2 text-xs text-slate-300 hover:bg-white/5 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-semibold"
                >
                  Publish Event
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.events.map((evt) => (
              <div
                key={evt.id}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 flex flex-col justify-between relative group"
              >
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteEvent(evt.id)}
                    className="absolute top-4 right-4 p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors opacity-80 group-hover:opacity-100"
                    title="Delete event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div className="space-y-4">
                  <div className="flex items-center justify-between pr-8">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {evt.category}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      {evt.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {evt.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="space-y-2 pt-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{evt.date}</span>
                    </div>
                    {evt.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{evt.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-white/10 flex items-center justify-between">
                  {evt.badge && (
                    <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                      {evt.badge}
                    </span>
                  )}
                  <button
                    onClick={onOpenJoin}
                    className="ml-auto text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. JOIN CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-10 sm:p-16 rounded-3xl border border-indigo-500/40 text-center relative overflow-hidden glow-border">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/30 via-transparent to-blue-900/30 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to build scalable software with ASE?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Join the ISE department's most active technical community. Gain hands-on experience in cloud architectures, full-stack development, and competitive hackathons.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenJoin}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-2xl text-sm shadow-xl glow-border transition-all hover:scale-105 inline-flex items-center gap-2"
              >
                <span>Register as ASE Member</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
