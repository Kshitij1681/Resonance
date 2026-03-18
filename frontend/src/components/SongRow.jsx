import { Play, Pause, Heart, MoreHorizontal, Plus, ListPlus, Trash2 } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import usePlaylistStore from '../stores/playlistStore';
import useAuthStore from '../stores/authStore';
import { formatTime, formatPlays } from '../lib/utils';
import { useState, useRef, useEffect } from 'react';
import api from '../lib/api';
import toast from 'react-hot-toast';

export default function SongRow({ song, index, queue, onLike, onRemove, showIndex = true }) {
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

  const handlePlay = () => {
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
      toast.error('Failed to like song');
    }
  };

  return (
    <div
      className={`song-row ${isCurrent ? 'playing' : ''} animate-fade-in`}
      onClick={handlePlay}
    >
      {/* Index / playing indicator */}
      {showIndex && (
        <div className="w-6 text-center flex-shrink-0">
          {isCurrent && isPlaying ? (
            <div className="flex items-end gap-px h-4 justify-center">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="equalizer-bar" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          ) : (
            <span className={`text-xs ${isCurrent ? 'text-violet-soft' : 'text-white/20 group-hover:hidden'}`}>
              {index + 1}
            </span>
          )}
          <Play size={12} className="hidden group-hover:block text-white/60 mx-auto" />
        </div>
      )}

      {/* Cover */}
      <img
        src={song.coverUrl || `https://picsum.photos/seed/${song._id}/40/40`}
        alt={song.title}
        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
      />

      {/* Title + artist */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isCurrent ? 'text-violet-soft' : ''}`}>
          {song.title}
        </p>
        <p className="text-xs text-white/40 truncate">{song.artist}</p>
      </div>

      {/* Album */}
      <p className="text-sm text-white/30 truncate w-40 hidden md:block">{song.album}</p>

      {/* Genre */}
      <span className="tag-violet hidden lg:inline">{song.genre}</span>

      {/* Plays */}
      <span className="text-xs text-white/20 w-16 text-right hidden xl:block font-mono">
        {formatPlays(song.plays)}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 ml-auto" onClick={e => e.stopPropagation()}>
        <button
          onClick={handleLike}
          className={`p-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 ${liked ? 'opacity-100 text-rose-bright' : 'text-white/20 hover:text-rose-bright'}`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>

        <span className="text-xs text-white/20 font-mono w-10 text-right">{formatTime(song.duration)}</span>

        <div className="relative" ref={menuRef}>
          <button
            onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            className="p-1.5 rounded-lg text-white/20 hover:text-white transition-all opacity-0 group-hover:opacity-100"
          >
            <MoreHorizontal size={14} />
          </button>

          {showMenu && (
            <div className="absolute right-0 bottom-full mb-1 w-48 bg-obsidian-700 border border-white/10 rounded-xl shadow-card-hover z-50 overflow-hidden animate-fade-in">
              <button
                onClick={() => { addToQueue(song); setShowMenu(false); toast.success('Added to queue'); }}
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
                      onClick={async () => { await addSongToPlaylist(pl._id, song._id); setShowMenu(false); }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Plus size={12} />
                      <span className="truncate">{pl.name}</span>
                    </button>
                  ))}
                </>
              )}

              {onRemove && (
                <>
                  <div className="border-t border-white/5 mx-2 my-1" />
                  <button
                    onClick={() => { onRemove(song._id); setShowMenu(false); }}
                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-rose-bright/70 hover:text-rose-bright hover:bg-rose-glow/5 transition-all"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
