// Format seconds to MM:SS
export const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

// Format large numbers
export const formatPlays = (n) => {
  if (!n) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
};

// Genre color map
export const genreColor = (genre) => {
  const map = {
    'Electronic': 'cyan',
    'Pop': 'rose',
    'Rock': 'orange',
    'Hip-Hop': 'yellow',
    'Jazz': 'amber',
    'Classical': 'blue',
    'R&B': 'pink',
    'Country': 'green',
    'Latin': 'red',
    'Indie': 'purple',
    'Metal': 'slate',
    'Folk': 'lime',
    'Soul': 'violet',
  };
  return map[genre] || 'violet';
};

// Random gradient for playlist covers
export const playlistGradients = [
  'from-violet-600 to-cyan-600',
  'from-rose-600 to-orange-500',
  'from-emerald-600 to-cyan-600',
  'from-blue-600 to-violet-600',
  'from-pink-600 to-rose-600',
  'from-amber-500 to-orange-600',
  'from-teal-600 to-green-600',
  'from-indigo-600 to-blue-600',
];

export const getPlaylistGradient = (index) =>
  playlistGradients[index % playlistGradients.length];
