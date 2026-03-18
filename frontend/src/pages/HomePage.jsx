import { useEffect, useState } from 'react';
import { TrendingUp, Clock, Sparkles, Play, ChevronRight } from 'lucide-react';
import api from '../lib/api';
import useAuthStore from '../stores/authStore';
import usePlayerStore from '../stores/playerStore';
import SongCard from '../components/SongCard';
import SongRow from '../components/SongRow';

export default function HomePage() {
  const user = useAuthStore(s => s.user);
  const { playQueue } = usePlayerStore();
  const [trending, setTrending] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    const fetch = async () => {
      try {
        const [t, r] = await Promise.all([
          api.get('/songs/trending'),
          api.get('/songs?sort=-createdAt&limit=8'),
        ]);
        setTrending(t.data.songs);
        setRecent(r.data.songs);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const Skeleton = () => (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="skeleton aspect-square" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-10 animate-fade-in">
      {/* Hero greeting */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-dim/60 via-obsidian-800 to-obsidian-900 p-8 border border-white/5">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-violet-glow/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-cyan-glow/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <p className="text-white/40 text-sm font-body mb-1">{greeting},</p>
          <h1 className="font-display text-4xl font-bold mb-3">
            {user?.username} <span className="text-gradient">🎵</span>
          </h1>
          <p className="text-white/50 text-sm mb-6 max-w-md">
            Ready to vibe? {trending.length > 0 && `${trending.length} trending tracks are waiting.`}
          </p>

          {trending.length > 0 && (
            <button
              onClick={() => playQueue(trending, 0)}
              className="btn-primary flex items-center gap-2 px-8 py-3 text-base"
            >
              <Play size={18} fill="white" /> Play Trending
            </button>
          )}
        </div>
      </div>

      {/* Trending section */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-violet-soft" />
            <h2 className="font-display text-xl font-bold">Trending Now</h2>
          </div>
          <span className="text-xs text-white/30">{trending.length} tracks</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {loading
            ? Array(5).fill(0).map((_, i) => <Skeleton key={i} />)
            : trending.slice(0, 5).map(song => (
                <SongCard key={song._id} song={song} queue={trending} />
              ))
          }
        </div>
      </section>

      {/* Recently Added */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-cyan-bright" />
            <h2 className="font-display text-xl font-bold">Recently Added</h2>
          </div>
        </div>

        {/* Header row */}
        <div className="flex items-center gap-3 px-3 pb-2 border-b border-white/5 text-xs text-white/20 uppercase tracking-wider mb-1">
          <div className="w-6" />
          <div className="w-10" />
          <div className="flex-1">Title</div>
          <div className="w-40 hidden md:block">Album</div>
          <div className="w-20 hidden lg:block">Genre</div>
          <div className="w-10 text-right">Time</div>
          <div className="w-8" />
        </div>

        <div className="space-y-0.5">
          {loading
            ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3">
                  <div className="skeleton w-6 h-4 rounded" />
                  <div className="skeleton w-10 h-10 rounded-lg" />
                  <div className="flex-1 space-y-1">
                    <div className="skeleton h-3 w-2/3 rounded" />
                    <div className="skeleton h-3 w-1/3 rounded" />
                  </div>
                </div>
              ))
            : recent.map((song, i) => (
                <SongRow key={song._id} song={song} index={i} queue={recent} />
              ))
          }
        </div>
      </section>
    </div>
  );
}
