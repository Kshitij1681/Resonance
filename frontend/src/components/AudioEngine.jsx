import { useEffect, useRef } from 'react';
import usePlayerStore from '../stores/playerStore';

export default function AudioEngine() {
  const audioRef = useRef(null);
  const {
    currentSong, isPlaying, volume, isMuted, repeatMode,
    setAudioRef, setProgress, setDuration, nextSong,
  } = usePlayerStore();

  // Register ref into store
  useEffect(() => {
    setAudioRef(audioRef.current);
  }, []);

  // Load new song
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    audio.src = currentSong.audioUrl;
    audio.load();
    if (isPlaying) audio.play().catch(() => {});
  }, [currentSong]);

  // Play / pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying]);

  // Volume / mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Repeat
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = repeatMode === 'one';
  }, [repeatMode]);

  const handleTimeUpdate = () => {
    setProgress(audioRef.current?.currentTime || 0);
  };
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current?.duration || 0);
  };
  const handleEnded = () => {
    if (repeatMode !== 'one') nextSong();
  };

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={handleEnded}
      preload="metadata"
      style={{ display: 'none' }}
    />
  );
}
