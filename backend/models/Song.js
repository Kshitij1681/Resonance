const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Song title is required'],
    trim: true
  },
  artist: {
    type: String,
    required: [true, 'Artist is required'],
    trim: true
  },
  album: {
    type: String,
    default: 'Unknown Album',
    trim: true
  },
  genre: {
    type: String,
    default: 'Unknown',
    enum: ['Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 'R&B', 'Country', 'Latin', 'Indie', 'Metal', 'Folk', 'Soul', 'Unknown']
  },
  duration: {
    type: Number,  // in seconds
    default: 0
  },
  audioUrl: {
    type: String,
    required: [true, 'Audio URL is required']
  },
  coverUrl: {
    type: String,
    default: ''
  },
  year: {
    type: Number,
    default: new Date().getFullYear()
  },
  plays: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

songSchema.index({ title: 'text', artist: 'text', album: 'text' });

module.exports = mongoose.model('Song', songSchema);
