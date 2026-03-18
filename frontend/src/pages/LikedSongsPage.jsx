import { useEffect, useState } from 'react';
import { Heart, Play, Shuffle } from 'lucide-react';
import api from '../lib/api';
import useAuthStore from '../stores/authStore';
import usePlayerStore from '../stores/playerStore';
import SongRow from '../components/SongRow';

export default function LikedSongsPage() {
  const user = useAuthStore(s => s.user);
  const { playQueue, toggleShuffle } = usePlayerStore();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLiked = async () => {
    try {
      // Fetch all songs, client-side filter liked by user
      const { data } = await api.get('/songs?limit=100');
      const liked = data.songs.filter(s => s.likes?.includes(user?._id));
      setSongs(liked);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLiked(); }, []);

  const handleUnlike = (songId) => {
    setSongs(prev => prev.filter(s => s._id !== songId));
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-rose-glow/20 to-obsidian-950 p-6 pb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-glow/10 to-violet-glow/5 pointer-events-none" />
        <div className="relative flex items-end gap-6">
          {/* Cover */}
          <div className="w-44 h-44 rounded-2xl bg-gradient-to-br from-rose-glow to-violet-glow flex-shrink-0 flex items-center justify-center shadow-glow-rose">
            <Heart size={56} className="text-white" fill="white" />
          </div>
          <div className="pb-1">
            <p className="text-xs text-white/30 uppercase tracking-widest mb-2">Playlist</p>
            <h1 className="font-display text-4xl font-bold mb-2">Liked Songs</h1>
            <p className="text-white/30 text-sm">{songs.length} songs you love</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 relative">
          <button
            onClick={() => songs.length && playQueue(songs, 0)}
            disabled={!songs.length}
            className="btn-primary flex items-center gap-2 disabled:opacity-30"
          >
            <Play size={16} fill="white" /> Play All
          </button>
          <button
            onClick={() => { toggleShuffle(); songs.length && playQueue(songs, Math.floor(Math.random() * songs.length)); }}
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <Shuffle size={15} /> Shuffle
          </button>
        </div>
      </div>

      {/* Songs */}
      <div className="px-6 py-4">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3">
              <div className="skeleton w-6 h-4 rounded" />
              <div className="skeleton w-10 h-10 rounded-lg" />
              <div className="flex-1 space-y-1.5">
                <div className="skeleton h-3 w-2/3 rounded" />
                <div className="skeleton h-3 w-1/3 rounded" />
              </div>
            </div>
          ))
        ) : songs.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-white/20">
            <Heart size={48} className="mb-4 opacity-30" />
            <p className="text-xl font-display">No liked songs yet</p>
            <p className="text-sm mt-1">Heart a song to save it here</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 px-3 pb-2 border-b border-white/5 text-xs text-white/20 uppercase tracking-wider mb-1">
              <div className="w-6" /><div className="w-10" />
              <div className="flex-1">Title</div>
              <div className="w-40 hidden md:block">Album</div>
              <div className="w-20 hidden lg:block">Genre</div>
              <div className="w-10 text-right">Time</div>
              <div className="w-8" />
            </div>
            {songs.map((song, i) => (
              <SongRow
                key={song._id}
                song={song}
                index={i}
                queue={songs}
                onLike={(id, isNowLiked) => { if (!isNowLiked) handleUnlike(id); }}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
