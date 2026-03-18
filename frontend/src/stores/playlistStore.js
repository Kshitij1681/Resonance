import { create } from 'zustand';
import api from '../lib/api';
import toast from 'react-hot-toast';

const usePlaylistStore = create((set, get) => ({
  playlists: [],
  isLoading: false,

  fetchMyPlaylists: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/playlists/my');
      set({ playlists: data.playlists, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  createPlaylist: async (name, description = '', isPublic = false) => {
    try {
      const { data } = await api.post('/playlists', { name, description, isPublic });
      set(s => ({ playlists: [data.playlist, ...s.playlists] }));
      toast.success('Playlist created!');
      return data.playlist;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create playlist');
      return null;
    }
  },

  deletePlaylist: async (id) => {
    try {
      await api.delete(`/playlists/${id}`);
      set(s => ({ playlists: s.playlists.filter(p => p._id !== id) }));
      toast.success('Playlist deleted');
    } catch {
      toast.error('Failed to delete playlist');
    }
  },

  addSongToPlaylist: async (playlistId, songId) => {
    try {
      const { data } = await api.post(`/playlists/${playlistId}/songs`, { songId });
      set(s => ({
        playlists: s.playlists.map(p => p._id === playlistId ? data.playlist : p)
      }));
      toast.success('Song added to playlist');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add song');
      return false;
    }
  },

  removeSongFromPlaylist: async (playlistId, songId) => {
    try {
      const { data } = await api.delete(`/playlists/${playlistId}/songs/${songId}`);
      set(s => ({
        playlists: s.playlists.map(p => p._id === playlistId ? data.playlist : p)
      }));
      toast.success('Song removed from playlist');
    } catch {
      toast.error('Failed to remove song');
    }
  },

  updatePlaylist: async (id, updates) => {
    try {
      const { data } = await api.put(`/playlists/${id}`, updates);
      set(s => ({
        playlists: s.playlists.map(p => p._id === id ? data.playlist : p)
      }));
      toast.success('Playlist updated');
      return data.playlist;
    } catch {
      toast.error('Failed to update playlist');
      return null;
    }
  }
}));

export default usePlaylistStore;
