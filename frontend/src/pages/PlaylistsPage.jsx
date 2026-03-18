import { useState } from 'react';
import { Plus, ListMusic, Music2, Trash2, Globe, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePlaylistStore from '../stores/playlistStore';
import usePlayerStore from '../stores/playerStore';
import { getPlaylistGradient } from '../lib/utils';
import CreatePlaylistModal from '../components/CreatePlaylistModal';

export default function PlaylistsPage() {
  const playlists = usePlaylistStore(s => s.playlists);
  const deletePlaylist = usePlaylistStore(s => s.deletePlaylist);
  const { playQueue } = usePlayerStore();
  const [showCreate, setShowCreate] = useState(false);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Delete this playlist?')) await deletePlaylist(id);
  };

  const handlePlay = (e, pl) => {
    e.preventDefault();
    e.stopPropagation();
    if (pl.songs?.length) playQueue(pl.songs, 0);
  };

  return (
    <>
      {showCreate && <CreatePlaylistModal onClose={() => setShowCreate(false)} />}

      <div className="p-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-glow/30 to-cyan-glow/30 flex items-center justify-center border border-white/5">
              <ListMusic size={18} className="text-violet-soft" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">My Playlists</h1>
              <p className="text-white/30 text-xs">{playlists.length} playlists</p>
            </div>
          </div>
          <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> New Playlist
          </button>
        </div>

        {playlists.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-white/20">
            <div className="w-24 h-24 rounded-2xl bg-obsidian-800 flex items-center justify-center mb-6 border border-white/5">
              <ListMusic size={36} className="opacity-40" />
            </div>
            <p className="text-xl font-display text-white/20">No playlists yet</p>
            <p className="text-sm mt-2 mb-6 text-white/10">Create your first playlist and add your favourite songs</p>
            <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Create Playlist
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Create new card */}
            <button
              onClick={() => setShowCreate(true)}
              className="glass-card rounded-2xl overflow-hidden border-dashed border-white/10 hover:border-violet-glow/30 transition-all duration-300 group cursor-pointer flex flex-col items-center justify-center aspect-square gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-violet-dim/30 flex items-center justify-center transition-all">
                <Plus size={20} className="text-white/30 group-hover:text-violet-soft" />
              </div>
              <span className="text-sm text-white/30 group-hover:text-white/60 transition-colors">New Playlist</span>
            </button>

            {playlists.map((pl, i) => (
              <Link
                key={pl._id}
                to={`/playlists/${pl._id}`}
                className="glass-card-hover rounded-2xl overflow-hidden group relative"
              >
                {/* Cover */}
                <div className={`aspect-square bg-gradient-to-br ${getPlaylistGradient(i)} flex items-center justify-center relative overflow-hidden`}>
                  {pl.songs?.length > 0 ? (
                    <div className="grid grid-cols-2 w-full h-full">
                      {pl.songs.slice(0, 4).map((s, k) => (
                        <img key={k}
                          src={s.coverUrl || `https://picsum.photos/seed/${s._id}/100/100`}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ))}
                    </div>
                  ) : (
                    <Music2 size={32} className="text-white/40" />
                  )}

                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                    <button
                      onClick={(e) => handlePlay(e, pl)}
                      disabled={!pl.songs?.length}
                      className="w-12 h-12 rounded-full bg-violet-glow flex items-center justify-center shadow-glow-violet scale-90 group-hover:scale-100 transition-transform disabled:opacity-30"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3">
                  <div className="flex items-start justify-between gap-1">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{pl.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {pl.isPublic ? <Globe size={10} className="text-cyan-bright flex-shrink-0" /> : <Lock size={10} className="text-white/20 flex-shrink-0" />}
                        <p className="text-xs text-white/30 truncate">{pl.songs?.length || 0} songs</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleDelete(e, pl._id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-white/20 hover:text-rose-bright transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
