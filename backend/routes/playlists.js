const express = require('express');
const router = express.Router();
const Playlist = require('../models/Playlist');
const { protect } = require('../middleware/auth');

// GET /api/playlists/my - Get user's playlists (protected)
router.get('/my', protect, async (req, res) => {
  try {
    const playlists = await Playlist.find({ owner: req.user._id })
      .populate('songs')
      .sort('-updatedAt');
    res.json({ playlists });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/playlists/public - Get public playlists
router.get('/public', async (req, res) => {
  try {
    const playlists = await Playlist.find({ isPublic: true })
      .populate('songs')
      .populate('owner', 'username')
      .sort('-createdAt')
      .limit(20);
    res.json({ playlists });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/playlists/:id
router.get('/:id', async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate('songs')
      .populate('owner', 'username');
    if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
    res.json({ playlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/playlists - Create playlist (protected)
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, isPublic } = req.body;
    const playlist = await Playlist.create({
      name, description, isPublic,
      owner: req.user._id
    });
    res.status(201).json({ playlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/playlists/:id - Update playlist (protected)
router.put('/:id', protect, async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, description, isPublic, coverUrl } = req.body;
    if (name) playlist.name = name;
    if (description !== undefined) playlist.description = description;
    if (isPublic !== undefined) playlist.isPublic = isPublic;
    if (coverUrl) playlist.coverUrl = coverUrl;

    await playlist.save();
    res.json({ playlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/playlists/:id/songs - Add song to playlist (protected)
router.post('/:id/songs', protect, async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { songId } = req.body;
    if (playlist.songs.includes(songId)) {
      return res.status(400).json({ message: 'Song already in playlist' });
    }

    playlist.songs.push(songId);
    await playlist.save();
    
    const updated = await Playlist.findById(playlist._id).populate('songs');
    res.json({ playlist: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/playlists/:id/songs/:songId - Remove song from playlist (protected)
router.delete('/:id/songs/:songId', protect, async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    playlist.songs = playlist.songs.filter(s => s.toString() !== req.params.songId);
    await playlist.save();
    
    const updated = await Playlist.findById(playlist._id).populate('songs');
    res.json({ playlist: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/playlists/:id (protected)
router.delete('/:id', protect, async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist not found' });
    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await playlist.deleteOne();
    res.json({ message: 'Playlist deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
