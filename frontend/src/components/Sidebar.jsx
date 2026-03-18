import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, Music2, ListMusic, Heart, LogOut, Plus, Radio } from 'lucide-react';
import useAuthStore from '../stores/authStore';
import usePlaylistStore from '../stores/playlistStore';
import { getInitials, getPlaylistGradient } from '../lib/utils';
import { useState } from 'react';
import CreatePlaylistModal from './CreatePlaylistModal';

const NAV = [
  { to: '/',        icon: Home,      label: 'Home'    },
  { to: '/browse',  icon: Radio,     label: 'Browse'  },
  { to: '/search',  icon: Search,    label: 'Search'  },
  { to: '/liked',   icon: Heart,     label: 'Liked Songs' },
];

export default function Sidebar() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const playlists = usePlaylistStore(s => s.playlists);
  const navigate = useNavigate();
  const [showCreate, setShowCreate] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className="flex flex-col h-full bg-obsidian-900 p-4 gap-2">
        {/* Logo */}
        <div className="px-2 py-3 mb-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-glow to-cyan-glow flex items-center justify-center shadow-glow-violet">
              <Music2 size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-gradient">
              Resonance
            </span>
          </div>
        </div>

        {/* Primary Nav */}
        <nav className="space-y-0.5">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span className="text-sm">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-white/5 my-2" />

        {/* Playlists section */}
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">
              Playlists
            </span>
            <button
              onClick={() => setShowCreate(true)}
              className="w-6 h-6 rounded-md bg-white/5 hover:bg-violet-dim/40 flex items-center justify-center transition-all duration-200 hover:text-violet-soft"
            >
              <Plus size={13} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-0.5">
            <NavLink
              to="/playlists"
              className={({ isActive }) => `nav-link text-sm ${isActive ? 'active' : ''}`}
            >
              <ListMusic size={16} />
              <span>All Playlists</span>
            </NavLink>

            {playlists.map((pl, i) => (
              <NavLink
                key={pl._id}
                to={`/playlists/${pl._id}`}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 ${isActive ? 'text-white bg-white/5' : ''}`
                }
              >
                <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${getPlaylistGradient(i)} flex-shrink-0 flex items-center justify-center`}>
                  <Music2 size={10} className="text-white" />
                </div>
                <span className="text-xs truncate">{pl.name}</span>
                <span className="text-xs text-white/20 ml-auto flex-shrink-0">{pl.songs?.length || 0}</span>
              </NavLink>
            ))}

            {playlists.length === 0 && (
              <div className="px-3 py-4 text-center">
                <p className="text-xs text-white/20">No playlists yet</p>
                <button
                  onClick={() => setShowCreate(true)}
                  className="mt-2 text-xs text-violet-soft hover:text-violet-bright transition-colors"
                >
                  + Create one
                </button>
              </div>
            )}
          </div>
        </div>

        {/* User avatar & logout */}
        <div className="border-t border-white/5 pt-3 mt-2">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-glow to-cyan-glow flex items-center justify-center text-xs font-bold flex-shrink-0">
              {getInitials(user?.username)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.username}</p>
              <p className="text-xs text-white/30 truncate">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-7 h-7 rounded-lg hover:bg-rose-glow/20 flex items-center justify-center text-white/40 hover:text-rose-bright transition-all duration-200"
              title="Logout"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </div>

      {showCreate && <CreatePlaylistModal onClose={() => setShowCreate(false)} />}
    </>
  );
}
