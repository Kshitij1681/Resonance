import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Music2, Eye, EyeOff, Loader2 } from 'lucide-react';
import useAuthStore from '../stores/authStore';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error("Passwords don't match");
      return;
    }
    const result = await register(form.username, form.email, form.password);
    if (result.success) {
      toast.success('Account created! Welcome to Resonance 🎵');
      navigate('/');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-violet-glow/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-cyan-glow/8 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md animate-fade-in-up">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-glow to-cyan-glow flex items-center justify-center shadow-glow-violet mb-4 animate-float">
            <Music2 size={24} className="text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold text-gradient glow-text">Resonance</h1>
          <p className="text-white/30 text-sm mt-2">Join the music revolution</p>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-white/8 shadow-card">
          <h2 className="font-display text-2xl font-bold mb-1">Create account</h2>
          <p className="text-white/40 text-sm mb-8">Start your musical journey</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Username</label>
              <input type="text" value={form.username} onChange={update('username')}
                placeholder="cooluser123" className="input-field" minLength={3} maxLength={20} required />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Email</label>
              <input type="email" value={form.email} onChange={update('email')}
                placeholder="you@example.com" className="input-field" required />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={update('password')}
                  placeholder="Min 6 characters" className="input-field pr-12" minLength={6} required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Confirm Password</label>
              <input type={showPw ? 'text' : 'password'} value={form.confirm} onChange={update('confirm')}
                placeholder="Repeat password" className="input-field" required />
            </div>

            <button type="submit" disabled={isLoading}
              className="btn-primary w-full mt-6 flex items-center justify-center gap-2 py-3">
              {isLoading ? <><Loader2 size={16} className="animate-spin" /> Creating account...</> : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-white/30 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-soft hover:text-violet-bright transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
