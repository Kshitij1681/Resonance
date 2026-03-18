import { X, Music2, Trash2 } from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import { formatTime } from '../lib/utils';

export default function QueuePanel({ onClose }) {
  const { queue, currentSong, queueIndex, playSong, removeFromQueue, clearQueue } = usePlayerStore();

  return (
    <div className="absolute bottom-20 right-0 w-80 bg-obsidian-800 border border-white/10 rounded-tl-2xl shadow-card-hover z-50 flex flex-col max-h-96 animate-slide-up">
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <h3 className="font-display font-semibold text-sm">Queue</h3>
        <div className="flex items-center gap-2">
          {queue.length > 0 && (
            <button
              onClick={clearQueue}
              className="text-xs text-white/30 hover:text-rose-bright transition-colors"
            >
              Clear
            </button>
          )}
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="overflow-y-auto no-scrollbar flex-1">
        {queue.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-white/20">
            <Music2 size={28} className="mb-2" />
            <p className="text-sm">Queue is empty</p>
          </div>
        ) : (
          queue.map((song, i) => {
            const isCurrent = song._id === currentSong?._id;
            return (
              <div
                key={song._id}
                className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-white/5 transition-all group ${isCurrent ? 'bg-violet-dim/20' : ''}`}
                onClick={() => playSong(song, queue)}
              >
                <div className="w-4 text-center flex-shrink-0">
                  {isCurrent ? (
                    <div className="flex items-end gap-px h-4 justify-center">
                      {[...Array(4)].map((_, k) => (
                        <div key={k} className="equalizer-bar" style={{ animationDelay: `${k * 0.1}s` }} />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-white/20">{i + 1}</span>
                  )}
                </div>
                <img
                  src={song.coverUrl || `https://picsum.photos/seed/${song._id}/32/32`}
                  alt={song.title}
                  className="w-8 h-8 rounded object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium truncate ${isCurrent ? 'text-violet-soft' : ''}`}>
                    {song.title}
                  </p>
                  <p className="text-xs text-white/30 truncate">{song.artist}</p>
                </div>
                <span className="text-xs text-white/20 font-mono">{formatTime(song.duration)}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFromQueue(song._id); }}
                  className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-rose-bright transition-all"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
