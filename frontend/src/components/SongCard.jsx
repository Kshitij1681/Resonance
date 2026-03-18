import { Play, Pause, Heart, MoreHorizontal, Plus, ListPlus } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import usePlaylistStore from '../stores/playlistStore';
import useAuthStore from '../stores/authStore';
import { formatTime, formatPlays } from '../lib/utils';
import { useState, useRef, useEffect } from 'react';
import api from '../lib/api';
import toast from 'react-hot-toast';

export default function SongCard({ song, queue, onLike }) {
  const { currentSong, isPlaying, playSong, togglePlay, addToQueue } = usePlayerStore();
  const playlists = usePlaylistStore(s => s.playlists);
  const addSongToPlaylist = usePlaylistStore(s => s.addSongToPlaylist);
  const user = useAuthStore(s => s.user);
  const [showMenu, setShowMenu] = useState(false);
  const [liked, setLiked] = useState(song.likes?.includes(user?._id));
  const menuRef = useRef(null);

  const isCurrent = currentSong?._id === song._id;

  useEffect(() => {
    const close = (e) => { if (!menuRef.current?.contains(e.target)) setShowMenu(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const handlePlay = (e) => {
    e.stopPropagation();
    if (isCurrent) togglePlay();
    else playSong(song, queue || [song]);
  };

  const handleLike = async (e) => {
    e.stopPropagation();
    try {
      await api.put(`/songs/${song._id}/like`);
      setLiked(!liked);
      if (onLike) onLike(song._id, !liked);
    } catch {
      toast.error('Please log in to like songs');
    }
  };

  const handleAddToPlaylist = async (playlistId) => {
    setShowMenu(false);
    await addSongToPlaylist(playlistId, song._id);
  };

  return (
    <div className="glass-card-hover rounded-2xl overflow-hidden group cursor-pointer relative"
         onClick={handlePlay}>
      {/* Cover */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={song.coverUrl || `https://picsum.photos/seed/${song._id}/200/200`}
          alt={song.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Play button */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${isCurrent && isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-glow-violet transition-all duration-200 ${isCurrent && isPlaying ? 'bg-violet-glow scale-100' : 'bg-black/60 backdrop-blur-sm scale-90 group-hover:scale-100'}`}>
            {isCurrent && isPlaying
              ? <Pause size={20} fill="white" className="text-white" />
              : <Play size={20} fill="white" className="text-white ml-0.5" />}
          </div>
        </div>

        {/* Playing indicator */}
        {isCurrent && isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-end gap-px h-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="equalizer-bar" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}

        {/* Duration badge */}
        <span className="absolute bottom-2 right-2 text-xs text-white/60 font-mono bg-black/40 backdrop-blur-sm px-1.5 py-0.5 rounded">
          {formatTime(song.duration)}
        </span>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={`text-sm font-semibold truncate ${isCurrent ? 'text-violet-soft' : ''}`}>
              {song.title}
            </p>
            <p className="text-xs text-white/40 truncate mt-0.5">{song.artist}</p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
            <button
              onClick={handleLike}
              className={`p-1.5 rounded-lg transition-all duration-200 ${liked ? 'text-rose-bright' : 'text-white/20 hover:text-rose-bright'}`}
            >
              <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
            </button>

            <div className="relative" ref={menuRef}>
              <button
                onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                className="p-1.5 rounded-lg text-white/20 hover:text-white transition-all duration-200"
              >
                <MoreHorizontal size={14} />
              </button>

              {showMenu && (
                <div className="absolute right-0 bottom-full mb-1 w-48 bg-obsidian-700 border border-white/10 rounded-xl shadow-card-hover z-50 overflow-hidden animate-fade-in">
                  <button
                    onClick={(e) => { e.stopPropagation(); addToQueue(song); setShowMenu(false); toast.success('Added to queue'); }}
                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <ListPlus size={14} /> Add to queue
                  </button>

                  {playlists.length > 0 && (
                    <>
                      <div className="border-t border-white/5 mx-2 my-1" />
                      <p className="px-3 py-1 text-xs text-white/20">Add to playlist</p>
                      {playlists.map(pl => (
                        <button
                          key={pl._id}
                          onClick={(e) => { e.stopPropagation(); handleAddToPlaylist(pl._id); }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                        >
                          <Plus size={12} />
                          <span className="truncate">{pl.name}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="tag-violet text-xs">{song.genre}</span>
          {song.plays > 0 && (
            <span className="text-xs text-white/20">{formatPlays(song.plays)} plays</span>
          )}
        </div>
      </div>
    </div>
  );
}
