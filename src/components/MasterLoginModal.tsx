import { useState } from 'react';
import { Lock, ShieldCheck, X, AlertCircle } from 'lucide-react';

interface MasterLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

type AuthMode = 'login' | 'register';

export default function MasterLoginModal({ isOpen, onClose, onLoginSuccess }: MasterLoginModalProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [registrationKey, setRegistrationKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password, ...(mode === 'register' ? { registrationKey } : {}) }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'The request could not be completed.');

      onLoginSuccess();
      setUsername('');
      setPassword('');
      setRegistrationKey('');
      setMode('login');
      onClose();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not reach the master account service.');
    } finally {
      setLoading(false);
    }
  };

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleClose = () => {
    setUsername('');
    setPassword('');
    setRegistrationKey('');
    setError('');
    setMode('login');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md glass-panel p-8 rounded-3xl border border-white/15 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close master account dialog"
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pr-8">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 glow-border">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              {mode === 'login' ? 'Master Coordinator Login' : 'Register a Master Account'}
            </h2>
            <p className="text-xs text-slate-400">For authorized faculty and club leads</p>
          </div>
        </div>

        <div className="flex gap-2 p-1 rounded-xl bg-black/20 border border-white/10 mb-5">
          <button
            type="button"
            onClick={() => changeMode('login')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${mode === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => changeMode('register')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${mode === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="master-username" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Username
            </label>
            <input
              id="master-username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              minLength={3}
              maxLength={32}
              required
              autoFocus
              className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div>
            <label htmlFor="master-password" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              id="master-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={mode === 'register' ? 'Use at least 10 characters' : 'Enter password'}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              minLength={mode === 'register' ? 10 : undefined}
              maxLength={128}
              required
              className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label htmlFor="master-registration-key" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Admin Setup Key
              </label>
              <input
                id="master-registration-key"
                type="password"
                value={registrationKey}
                onChange={(event) => setRegistrationKey(event.target.value)}
                placeholder="Ask the site administrator"
                autoComplete="off"
                required
                className="w-full bg-[#0a0d14] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
          )}

          {error && (
            <div role="alert" className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="bg-indigo-500/10 border border-indigo-500/20 p-3.5 rounded-xl text-xs text-slate-300 space-y-1">
            <span className="font-semibold text-indigo-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400" /> Admin access
            </span>
            <p className="text-slate-400">
              {mode === 'register'
                ? 'Registration needs the private setup key configured by the site administrator.'
                : 'Master accounts can manage Core Committee and Domain Team members.'}
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold px-6 py-2.5 rounded-xl text-xs shadow-lg glow-border transition-all disabled:opacity-50"
            >
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
