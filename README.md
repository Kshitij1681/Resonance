# 🎵 Resonance — MERN Music Player

A full-stack music player web application built with the MERN stack (MongoDB, Express, React, Node.js), styled with Tailwind CSS, and powered by Vite.

![Resonance Music Player](https://via.placeholder.com/1200x600/0a0a0f/8b5cf6?text=Resonance+Music+Player)

---

## ✨ Features

### 🔐 Authentication
- Register / Login with JWT-based auth
- Persistent sessions via localStorage
- Protected routes for authenticated users

### 🎵 Music Player
- Full playback controls (play, pause, skip, previous)
- Seek bar with real-time progress
- Volume control + mute toggle
- Shuffle mode
- Repeat modes: None / All / One
- Smooth album art rotation animation while playing
- Queue management (add, remove, clear)
- Auto-play next song in queue
- Play count tracking

### 🔍 Browse & Search
- Browse all songs with grid or list view
- Filter by genre (Pop, Rock, Hip-Hop, Jazz, Electronic, etc.)
- Real-time search with debounce (title, artist, album)
- Load more pagination

### ❤️ Liked Songs
- Like/unlike any song
- Dedicated "Liked Songs" playlist
- Unlike removes from the liked songs view

### 📋 Playlists
- Create unlimited playlists (with name, description, public/private)
- Add songs to playlists from any view (song card or row menu)
- Remove songs from playlists
- Delete playlists
- Visual playlist covers (collage of song covers)
- Play entire playlist or shuffle it
- Total duration display
- Public/private visibility toggle

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| State | Zustand |
| Routing | React Router v6 |
| HTTP | Axios |
| Notifications | React Hot Toast |
| Icons | Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT + bcryptjs |
| Fonts | Syne (display), DM Sans (body) |

---

## 📂 Project Structure

```
resonance-music-player/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Song.js
│   │   └── Playlist.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── songs.js
│   │   └── playlists.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── seed.js          ← Seed 12 sample songs
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── PlayerBar.jsx
│   │   │   ├── AudioEngine.jsx
│   │   │   ├── SongCard.jsx      ← Grid card with hover play
│   │   │   ├── SongRow.jsx       ← List row with context menu
│   │   │   ├── QueuePanel.jsx
│   │   │   └── CreatePlaylistModal.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── BrowsePage.jsx
│   │   │   ├── SearchPage.jsx
│   │   │   ├── PlaylistsPage.jsx
│   │   │   ├── PlaylistDetailPage.jsx
│   │   │   └── LikedSongsPage.jsx
│   │   ├── stores/
│   │   │   ├── authStore.js
│   │   │   ├── playerStore.js
│   │   │   └── playlistStore.js
│   │   ├── lib/
│   │   │   ├── api.js
│   │   │   └── utils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── package.json         ← Root scripts
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 1. Clone / download

```bash
cd resonance-music-player
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/musicplayer
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

### 3. Install dependencies

```bash
# Install root dev dependencies
npm install

# Install backend + frontend packages
npm run install:all
```

### 4. Seed sample songs (optional but recommended)

```bash
npm run seed
```

This adds 12 sample songs with real audio streams from SoundHelix.

### 5. Start development servers

```bash
npm run dev
```

This starts:
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:5173`

---

## 🎨 Design System

The app uses a custom **Obsidian dark theme**:

| Token | Value | Usage |
|---|---|---|
| `obsidian-950` | `#050507` | Root background |
| `obsidian-900` | `#0a0a0f` | Sidebar, player bar |
| `obsidian-800` | `#111118` | Cards, modals |
| `violet-glow` | `#7c3aed` | Primary accent, play buttons |
| `cyan-glow` | `#06b6d4` | Secondary accent, gradients |
| `rose-glow` | `#e11d48` | Like buttons, delete actions |

**Typography**: Syne (display/headings) + DM Sans (body)

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Songs
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/songs` | List songs (search, genre, page) |
| GET | `/api/songs/trending` | Top 10 by plays |
| GET | `/api/songs/:id` | Single song |
| POST | `/api/songs` | Add song (auth) |
| PUT | `/api/songs/:id/play` | Increment play count |
| PUT | `/api/songs/:id/like` | Toggle like (auth) |
| DELETE | `/api/songs/:id` | Delete song (auth, owner) |

### Playlists
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/playlists/my` | User's playlists (auth) |
| GET | `/api/playlists/public` | Public playlists |
| GET | `/api/playlists/:id` | Single playlist |
| POST | `/api/playlists` | Create playlist (auth) |
| PUT | `/api/playlists/:id` | Update playlist (auth) |
| POST | `/api/playlists/:id/songs` | Add song to playlist (auth) |
| DELETE | `/api/playlists/:id/songs/:songId` | Remove song (auth) |
| DELETE | `/api/playlists/:id` | Delete playlist (auth) |

---

## 🎧 Adding Custom Songs

You can add songs via the API (authenticated):

```bash
curl -X POST http://localhost:5000/api/songs \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Song",
    "artist": "My Artist",
    "album": "My Album",
    "genre": "Electronic",
    "duration": 240,
    "audioUrl": "https://your-audio-file.mp3",
    "coverUrl": "https://your-cover-image.jpg",
    "year": 2024
  }'
```

---

## 📦 Build for Production

```bash
npm run build
```

Outputs to `frontend/dist/`. Serve with Express static middleware or a CDN.

---

## 🙏 Credits

- Audio samples: [SoundHelix](https://www.soundhelix.com)
- Cover images: [Picsum Photos](https://picsum.photos)
- Icons: [Lucide](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com) — Syne, DM Sans
