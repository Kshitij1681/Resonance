import { useEffect, useState } from 'react';
import { Radio, Grid, List, Play } from 'lucide-react';
import api from '../lib/api';
import usePlayerStore from '../stores/playerStore';
import SongCard from '../components/SongCard';
import SongRow from '../components/SongRow';

const GENRES = ['All', 'Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 'R&B', 'Country', 'Latin', 'Indie', 'Metal', 'Folk', 'Soul'];

export default function BrowsePage() {
  const [songs, setSongs] = useState([]);
  const [genre, setGenre] = useState('All');
  const [view, setView] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const { playQueue } = usePlayerStore();
  const LIMIT = 20;

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page, limit: LIMIT });
        if (genre !== 'All') params.set('genre', genre);
        const { data } = await api.get(`/songs?${params}`);
        setSongs(prev => page === 1 ? data.songs : [...prev, ...data.songs]);
        setTotal(data.total);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [genre, page]);

  const handleGenre = (g) => {
    setGenre(g);
    setPage(1);
    setSongs([]);
  };

  const hasMore = songs.length < total;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-glow/30 to-violet-glow/30 flex items-center justify-center border border-white/5">
            <Radio size={18} className="text-cyan-bright" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Browse</h1>
            <p className="text-white/30 text-xs">{total} songs available</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {songs.length > 0 && (
            <button onClick={() => playQueue(songs, 0)} className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
              <Play size={14} fill="white" /> Play All
            </button>
          )}
          <div className="flex items-center bg-obsidian-700 rounded-xl p-1 border border-white/5">
            <button onClick={() => setView('grid')}
              className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-violet-dim/40 text-violet-soft' : 'text-white/30 hover:text-white'}`}>
              <Grid size={16} />
            </button>
            <button onClick={() => setView('list')}
              className={`p-2 rounded-lg transition-all ${view === 'list' ? 'bg-violet-dim/40 text-violet-soft' : 'text-white/30 hover:text-white'}`}>
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Genre pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {GENRES.map(g => (
          <button
            key={g}
            onClick={() => handleGenre(g)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              genre === g
                ? 'bg-violet-glow text-white shadow-glow-violet'
                : 'bg-obsidian-700 text-white/50 hover:text-white border border-white/5 hover:border-white/10'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Songs */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {songs.map(song => <SongCard key={song._id} song={song} queue={songs} />)}
          {loading && Array(10).fill(0).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden">
              <div className="skeleton aspect-square" />
              <div className="p-3 space-y-2">
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-0.5">
          <div className="flex items-center gap-3 px-3 pb-2 border-b border-white/5 text-xs text-white/20 uppercase tracking-wider mb-1">
            <div className="w-6" /><div className="w-10" />
            <div className="flex-1">Title</div>
            <div className="w-40 hidden md:block">Album</div>
            <div className="w-20 hidden lg:block">Genre</div>
            <div className="w-16 text-right hidden xl:block">Plays</div>
            <div className="w-10 text-right">Time</div>
            <div className="w-8" />
          </div>
          {songs.map((song, i) => <SongRow key={song._id} song={song} index={i} queue={songs} />)}
          {loading && Array(6).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3">
              <div className="skeleton w-6 h-4 rounded" />
              <div className="skeleton w-10 h-10 rounded-lg" />
              <div className="flex-1 space-y-1">
                <div className="skeleton h-3 w-2/3 rounded" />
                <div className="skeleton h-3 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && songs.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-white/20">
          <Radio size={48} className="mb-4 opacity-30" />
          <p className="text-lg font-display">No songs found</p>
          <p className="text-sm mt-1">Try a different genre</p>
        </div>
      )}

      {hasMore && !loading && (
        <div className="flex justify-center pt-4">
          <button onClick={() => setPage(p => p + 1)} className="btn-secondary">
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
