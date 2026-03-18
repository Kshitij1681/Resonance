import {
  Play, Pause, SkipBack, SkipForward, Shuffle,
  Repeat, Repeat1, Volume2, VolumeX, Volume1, ListMusic
} from 'lucide-react';
import usePlayerStore from '../stores/playerStore';
import { formatTime } from '../lib/utils';
import { useRef, useState } from 'react';
import QueuePanel from './QueuePanel';

export default function PlayerBar() {
  const {
    currentSong, isPlaying, progress, duration, volume, isMuted,
    isShuffle, repeatMode,
    togglePlay, nextSong, prevSong, setProgress, setVolume, toggleMute,
    toggleShuffle, cycleRepeat, audioRef,
  } = usePlayerStore();

  const [showQueue, setShowQueue] = useState(false);
  const progressBarRef = useRef(null);
  const volumeBarRef = useRef(null);

  const seekTo = (e) => {
    const bar = progressBarRef.current;
    if (!bar || !duration) return;
    const rect = bar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    const newTime = ratio * duration;
    if (audioRef) audioRef.currentTime = newTime;
    setProgress(newTime);
  };

  const changeVolume = (e) => {
    const bar = volumeBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    setVolume(ratio);
  };

  const progressPct = duration ? (progress / duration) * 100 : 0;
  const volumePct = isMuted ? 0 : volume * 100;

  const VolumeIcon = isMuted || volume === 0
    ? VolumeX
    : volume < 0.5 ? Volume1 : Volume2;

  const RepeatIcon = repeatMode === 'one' ? Repeat1 : Repeat;

  if (!currentSong) {
    return (
      <div className="h-20 border-t border-white/5 bg-obsidian-900 flex items-center justify-center">
        <p className="text-white/20 text-sm font-body">Select a song to start playing</p>
      </div>
    );
  }

  return (
    <>
      {showQueue && <QueuePanel onClose={() => setShowQueue(false)} />}

      <div className="h-20 border-t border-white/5 bg-obsidian-900 flex items-center px-4 gap-4 relative">
        {/* Ambient glow from album art */}
        {currentSong.coverUrl && (
          <div
            className="absolute inset-0 opacity-5 blur-3xl pointer-events-none"
            style={{ background: `url(${currentSong.coverUrl}) center/cover` }}
          />
        )}

        {/* Left: Song info */}
        <div className="flex items-center gap-3 w-64 flex-shrink-0">
          <div className="relative">
            <img
              src={currentSong.coverUrl || `https://picsum.photos/seed/${currentSong._id}/48/48`}
              alt={currentSong.title}
              className={`w-12 h-12 rounded-lg object-cover shadow-card ${isPlaying ? 'animate-spin-slow' : ''}`}
              style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
            />
            {isPlaying && (
              <div className="absolute inset-0 rounded-lg ring-2 ring-violet-glow/50 animate-pulse-glow" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{currentSong.title}</p>
            <p className="text-xs text-white/40 truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Center: Controls + progress */}
        <div className="flex-1 flex flex-col items-center gap-1.5 max-w-xl mx-auto">
          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleShuffle}
              className={`p-1.5 rounded-lg transition-all duration-200 ${isShuffle ? 'text-violet-bright' : 'text-white/30 hover:text-white'}`}
            >
              <Shuffle size={15} />
            </button>

            <button
              onClick={prevSong}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <SkipBack size={18} fill="currentColor" />
            </button>

            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-glow to-violet-bright flex items-center justify-center shadow-glow-violet hover:scale-105 active:scale-95 transition-all duration-200"
            >
              {isPlaying
                ? <Pause size={18} fill="white" className="text-white" />
                : <Play size={18} fill="white" className="text-white ml-0.5" />}
            </button>

            <button
              onClick={nextSong}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <SkipForward size={18} fill="currentColor" />
            </button>

            <button
              onClick={cycleRepeat}
              className={`p-1.5 rounded-lg transition-all duration-200 ${repeatMode !== 'none' ? 'text-violet-bright' : 'text-white/30 hover:text-white'}`}
            >
              <RepeatIcon size={15} />
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-white/30 w-8 text-right font-mono">
              {formatTime(progress)}
            </span>
            <div
              ref={progressBarRef}
              className="progress-bar flex-1"
              onClick={seekTo}
              style={{ background: `linear-gradient(to right, #7c3aed ${progressPct}%, rgba(255,255,255,0.08) ${progressPct}%)` }}
            >
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="text-xs text-white/30 w-8 font-mono">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Right: Volume + queue */}
        <div className="flex items-center gap-3 w-48 justify-end flex-shrink-0">
          <button
            onClick={() => setShowQueue(!showQueue)}
            className={`p-1.5 rounded-lg transition-all duration-200 ${showQueue ? 'text-violet-bright bg-violet-dim/20' : 'text-white/30 hover:text-white'}`}
          >
            <ListMusic size={16} />
          </button>

          <button
            onClick={toggleMute}
            className="p-1.5 rounded-lg text-white/30 hover:text-white transition-all duration-200"
          >
            <VolumeIcon size={16} />
          </button>

          <div
            ref={volumeBarRef}
            className="w-24 h-1 bg-white/10 rounded-full cursor-pointer"
            onClick={changeVolume}
          >
            <div
              className="h-full bg-gradient-to-r from-violet-glow to-cyan-glow rounded-full transition-all"
              style={{ width: `${volumePct}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
