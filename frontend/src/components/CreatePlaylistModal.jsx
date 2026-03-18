import { X, Music2 } from 'lucide-react';
import { useState } from 'react';
import usePlaylistStore from '../stores/playlistStore';

export default function CreatePlaylistModal({ onClose, onCreated }) {
  const createPlaylist = usePlaylistStore(s => s.createPlaylist);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    const pl = await createPlaylist(name.trim(), description.trim(), isPublic);
    setLoading(false);
    if (pl) {
      if (onCreated) onCreated(pl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md glass-card rounded-2xl p-6 border border-white/10 animate-scale-in shadow-card-hover"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-glow to-cyan-glow flex items-center justify-center">
              <Music2 size={16} />
            </div>
            <h2 className="font-display font-bold text-lg">Create Playlist</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="My Awesome Playlist"
              className="input-field"
              maxLength={50}
              autoFocus
            />
          </div>

          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What's this playlist about?"
              className="input-field resize-none h-20"
              maxLength={200}
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-11 h-6 rounded-full transition-all duration-300 relative ${isPublic ? 'bg-violet-glow' : 'bg-white/10'}`}
                 onClick={() => setIsPublic(!isPublic)}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${isPublic ? 'left-6' : 'left-1'}`} />
            </div>
            <div>
              <p className="text-sm font-medium">Make public</p>
              <p className="text-xs text-white/30">Anyone can view this playlist</p>
            </div>
          </label>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || loading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Playlist'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
