import { create } from 'zustand';
import api from '../lib/api';

const usePlayerStore = create((set, get) => ({
  // Current track
  currentSong: null,
  queue: [],
  queueIndex: -1,

  // Playback state
  isPlaying: false,
  progress: 0,        // seconds
  duration: 0,        // seconds
  volume: 0.8,
  isMuted: false,
  isShuffle: false,
  repeatMode: 'none', // 'none' | 'one' | 'all'

  // Audio element ref (set by player component)
  audioRef: null,

  setAudioRef: (ref) => set({ audioRef: ref }),

  playSong: (song, queueSongs = null) => {
    const queue = queueSongs || get().queue;
    const index = queue.findIndex(s => s._id === song._id);
    set({
      currentSong: song,
      queue: queueSongs || queue,
      queueIndex: index >= 0 ? index : 0,
      isPlaying: true,
      progress: 0,
    });
    // Increment play count
    api.put(`/songs/${song._id}/play`).catch(() => {});
  },

  playQueue: (songs, startIndex = 0) => {
    if (!songs.length) return;
    set({
      queue: songs,
      currentSong: songs[startIndex],
      queueIndex: startIndex,
      isPlaying: true,
      progress: 0,
    });
    api.put(`/songs/${songs[startIndex]._id}/play`).catch(() => {});
  },

  togglePlay: () => set(s => ({ isPlaying: !s.isPlaying })),

  pause: () => set({ isPlaying: false }),
  play: () => set({ isPlaying: true }),

  nextSong: () => {
    const { queue, queueIndex, isShuffle, repeatMode } = get();
    if (!queue.length) return;

    let nextIndex;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (queueIndex < queue.length - 1) {
      nextIndex = queueIndex + 1;
    } else if (repeatMode === 'all') {
      nextIndex = 0;
    } else {
      set({ isPlaying: false });
      return;
    }

    const nextSong = queue[nextIndex];
    set({ currentSong: nextSong, queueIndex: nextIndex, isPlaying: true, progress: 0 });
    api.put(`/songs/${nextSong._id}/play`).catch(() => {});
  },

  prevSong: () => {
    const { queue, queueIndex, progress } = get();
    if (!queue.length) return;
    // If past 3s, restart current song
    if (progress > 3) {
      set({ progress: 0 });
      const audio = get().audioRef;
      if (audio) audio.currentTime = 0;
      return;
    }
    const prevIndex = queueIndex > 0 ? queueIndex - 1 : queue.length - 1;
    const prevSong = queue[prevIndex];
    set({ currentSong: prevSong, queueIndex: prevIndex, isPlaying: true, progress: 0 });
  },

  setProgress: (seconds) => set({ progress: seconds }),
  setDuration: (seconds) => set({ duration: seconds }),

  setVolume: (vol) => set({ volume: vol, isMuted: vol === 0 }),
  toggleMute: () => {
    const { isMuted, volume } = get();
    set({ isMuted: !isMuted });
  },

  toggleShuffle: () => set(s => ({ isShuffle: !s.isShuffle })),
  cycleRepeat: () => {
    const modes = ['none', 'all', 'one'];
    const { repeatMode } = get();
    const next = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
    set({ repeatMode: next });
  },

  addToQueue: (song) => {
    const { queue } = get();
    if (!queue.find(s => s._id === song._id)) {
      set({ queue: [...queue, song] });
    }
  },

  removeFromQueue: (songId) => {
    const { queue, queueIndex, currentSong } = get();
    const newQueue = queue.filter(s => s._id !== songId);
    const newIndex = newQueue.findIndex(s => s._id === currentSong?._id);
    set({ queue: newQueue, queueIndex: newIndex >= 0 ? newIndex : 0 });
  },

  clearQueue: () => set({ queue: [], queueIndex: -1 }),
}));

export default usePlayerStore;
