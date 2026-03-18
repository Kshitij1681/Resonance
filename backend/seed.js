const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Song = require("./models/Song");

dotenv.config();

const sampleSongs = [
  {
    title: "Midnight Reverie",
    artist: "Luna Eclipse",
    album: "Neon Dreams",
    genre: "Electronic",
    duration: 245,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverUrl: "https://picsum.photos/seed/song1/300/300",
    year: 2024,
    plays: 15234,
  },
  {
    title: "Crimson Horizon",
    artist: "The Velvet Shadows",
    album: "Echoes of Forever",
    genre: "Indie",
    duration: 198,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverUrl: "https://picsum.photos/seed/song2/300/300",
    year: 2023,
    plays: 8721,
  },
  {
    title: "Electric Soul",
    artist: "Neon Pulse",
    album: "Future Bass",
    genre: "Electronic",
    duration: 312,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverUrl: "https://picsum.photos/seed/song3/300/300",
    year: 2024,
    plays: 22156,
  },
  {
    title: "Whispers in the Dark",
    artist: "Aurora Nights",
    album: "Stellar",
    genre: "Pop",
    duration: 223,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    coverUrl: "https://picsum.photos/seed/song4/300/300",
    year: 2023,
    plays: 31002,
  },
  {
    title: "Copper & Gold",
    artist: "The Drift",
    album: "Coastline",
    genre: "Folk",
    duration: 267,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    coverUrl: "https://picsum.photos/seed/song5/300/300",
    year: 2022,
    plays: 5430,
  },
  {
    title: "Ghost Protocol",
    artist: "Synthwave Rider",
    album: "Retrograde",
    genre: "Electronic",
    duration: 289,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    coverUrl: "https://picsum.photos/seed/song6/300/300",
    year: 2024,
    plays: 18943,
  },
  {
    title: "Burning Stars",
    artist: "Nova Collective",
    album: "Supernova",
    genre: "Rock",
    duration: 201,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    coverUrl: "https://picsum.photos/seed/song7/300/300",
    year: 2023,
    plays: 12788,
  },
  {
    title: "Blue Morphine",
    artist: "Jazz Phantom",
    album: "Midnight Sessions",
    genre: "Jazz",
    duration: 356,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    coverUrl: "https://picsum.photos/seed/song8/300/300",
    year: 2022,
    plays: 7654,
  },
  {
    title: "Rain on Saturn",
    artist: "Cosmos Dream",
    album: "Interstellar",
    genre: "Electronic",
    duration: 334,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    coverUrl: "https://picsum.photos/seed/song9/300/300",
    year: 2024,
    plays: 9201,
  },
  {
    title: "Velvet Underground",
    artist: "The Haze",
    album: "Static",
    genre: "Indie",
    duration: 188,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    coverUrl: "https://picsum.photos/seed/song10/300/300",
    year: 2023,
    plays: 14330,
  },
  {
    title: "Amber Waves",
    artist: "Solstice",
    album: "Golden Hour",
    genre: "R&B",
    duration: 241,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    coverUrl: "https://picsum.photos/seed/song11/300/300",
    year: 2024,
    plays: 25781,
  },
  {
    title: "Phantom Frequencies",
    artist: "Digital Specter",
    album: "Signal Lost",
    genre: "Electronic",
    duration: 278,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    coverUrl: "https://picsum.photos/seed/song12/300/300",
    year: 2023,
    plays: 16540,
  },
];

const seedDB = async () => {
  try {
    await Song.deleteMany({});
    console.log("Cleared existing songs");

    await Song.insertMany(sampleSongs);
    console.log(`✅ Seeded ${sampleSongs.length} sample songs`);

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

module.exports = seedDB;
