const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const { protect } = require('../middleware/auth');

// GET /api/songs - Get all songs with optional search/filter
router.get('/', async (req, res) => {
  try {
    const { search, genre, sort = '-createdAt', page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { artist: { $regex: search, $options: 'i' } },
        { album: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (genre && genre !== 'All') {
      query.genre = genre;
    }

    const songs = await Song.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('uploadedBy', 'username');

    const total = await Song.countDocuments(query);

    res.json({ songs, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/songs/trending - Get trending songs
router.get('/trending', async (req, res) => {
  try {
    const songs = await Song.find().sort('-plays').limit(10).populate('uploadedBy', 'username');
    res.json({ songs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/songs/:id
router.get('/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id).populate('uploadedBy', 'username');
    if (!song) return res.status(404).json({ message: 'Song not found' });
    res.json({ song });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/songs - Add a new song (protected)
router.post('/', protect, async (req, res) => {
  try {
    const { title, artist, album, genre, duration, audioUrl, coverUrl, year } = req.body;
    
    const song = await Song.create({
      title, artist, album, genre, duration, audioUrl, coverUrl, year,
      uploadedBy: req.user._id
    });
    
    res.status(201).json({ song });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/songs/:id/play - Increment play count
router.put('/:id/play', async (req, res) => {
  try {
    await Song.findByIdAndUpdate(req.params.id, { $inc: { plays: 1 } });
    res.json({ message: 'Play count updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/songs/:id/like - Toggle like (protected)
router.put('/:id/like', protect, async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found' });

    const isLiked = song.likes.includes(req.user._id);
    
    if (isLiked) {
      song.likes = song.likes.filter(id => id.toString() !== req.user._id.toString());
    } else {
      song.likes.push(req.user._id);
    }
    
    await song.save();
    res.json({ likes: song.likes.length, isLiked: !isLiked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/songs/:id (protected - only owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found' });
    if (song.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await song.deleteOne();
    res.json({ message: 'Song deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
