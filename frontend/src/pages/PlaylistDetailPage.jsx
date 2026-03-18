import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Shuffle, MoreHorizontal, Clock, Music2, ArrowLeft, Globe, Lock, Trash2 } from 'lucide-react';
import api from '../lib/api';
import usePlayerStore from '../stores/playerStore';
import usePlaylistStore from '../stores/playlistStore';
import SongRow from '../components/SongRow';
import { getPlaylistGradient, formatTime } from '../lib/utils';

export default function PlaylistDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playQueue, toggleShuffle, isShuffle } = usePlayerStore();
  const { playlists, removeSongFromPlaylist, deletePlaylist } = usePlaylistStore();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);

  // Prefer local store version (stays updated after mutations)
  useEffect(() => {
    const local = playlists.find(p => p._id === id);
    if (local) { setPlaylist(local); setLoading(false); return; }
    api.get(`/playlists/${id}`)
      .then(r => setPlaylist(r.data.playlist))
      .finally(() => setLoading(false));
  }, [id, playlists]);

  const totalDuration = playlist?.songs?.reduce((acc, s) => acc + (s.duration || 0), 0) || 0;
  const gradientIndex = playlists.findIndex(p => p._id === id);

  const handleDelete = async () => {
    if (!confirm('Delete this playlist?')) return;
    await deletePlaylist(id);
    navigate('/playlists');
  };

  const handleRemoveSong = async (songId) => {
    await removeSongFromPlaylist(id, songId);
  };

  if (loading) return (
    <div className="p-6 space-y-6 animate-pulse">
      <div className="flex gap-6">
        <div className="skeleton w-48 h-48 rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-3 pt-4">
          <div className="skeleton h-8 w-1/3 rounded" />
          <div className="skeleton h-4 w-1/4 rounded" />
        </div>
      </div>
    </div>
  );

  if (!playlist) return (
    <div className="flex flex-col items-center justify-center h-full text-white/20 gap-4">
      <Music2 size={48} className="opacity-30" />
      <p className="text-xl font-display">Playlist not found</p>
      <button onClick={() => navigate('/playlists')} className="btn-secondary text-sm">Back to Playlists</button>
    </div>
  );

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className={`relative bg-gradient-to-b from-obsidian-800 to-obsidian-950 p-6 pb-8`}>
        {/* Tinted background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${getPlaylistGradient(gradientIndex >= 0 ? gradientIndex : 0)} opacity-10 pointer-events-none`} />

        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/40 hover:text-white mb-6 transition-colors text-sm relative">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex items-end gap-6 relative">
          {/* Cover */}
          <div className={`w-44 h-44 rounded-2xl bg-gradient-to-br ${getPlaylistGradient(gradientIndex >= 0 ? gradientIndex : 0)} flex-shrink-0 overflow-hidden shadow-card-hover`}>
            {playlist.songs?.length > 0 ? (
              <div className="grid grid-cols-2 w-full h-full">
                {playlist.songs.slice(0, 4).map((s, k) => (
                  <img key={k} src={s.coverUrl || `https://picsum.photos/seed/${s._id}/100/100`} alt="" className="w-full h-full object-cover" />
                ))}
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Music2 size={40} className="text-white/40" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pb-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-white/30 uppercase tracking-widest">Playlist</span>
              {playlist.isPublic
                ? <span className="flex items-center gap-1 text-xs text-cyan-bright"><Globe size={10} /> Public</span>
                : <span className="flex items-center gap-1 text-xs text-white/20"><Lock size={10} /> Private</span>}
            </div>
            <h1 className="font-display text-4xl font-bold mb-2 truncate">{playlist.name}</h1>
            {playlist.description && (
              <p className="text-white/40 text-sm mb-3">{playlist.description}</p>
            )}
            <div className="flex items-center gap-4 text-sm text-white/30">
              <span>{playlist.songs?.length || 0} songs</span>
              {totalDuration > 0 && (
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {formatTime(totalDuration)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-6 relative">
          <button
            onClick={() => playlist.songs?.length && playQueue(playlist.songs, 0)}
            disabled={!playlist.songs?.length}
            className="btn-primary flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Play size={16} fill="white" /> Play
          </button>
          <button
            onClick={() => { toggleShuffle(); playlist.songs?.length && playQueue(playlist.songs, Math.floor(Math.random() * playlist.songs.length)); }}
            className={`btn-secondary flex items-center gap-2 text-sm ${isShuffle ? 'text-violet-soft border-violet-glow/30' : ''}`}
          >
            <Shuffle size={15} /> Shuffle
          </button>
          <button onClick={handleDelete} className="p-2.5 rounded-xl text-white/30 hover:text-rose-bright hover:bg-rose-glow/10 transition-all border border-white/5">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Song list */}
      <div className="px-6 py-4">
        {playlist.songs?.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-white/20">
            <Music2 size={40} className="mb-4 opacity-30" />
            <p className="font-display text-lg">No songs yet</p>
            <p className="text-sm mt-1">Browse songs and add them to this playlist</p>
            <button onClick={() => navigate('/browse')} className="btn-secondary mt-4 text-sm">Browse Songs</button>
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
            {playlist.songs.map((song, i) => (
              <SongRow
                key={song._id}
                song={song}
                index={i}
                queue={playlist.songs}
                onRemove={handleRemoveSong}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
