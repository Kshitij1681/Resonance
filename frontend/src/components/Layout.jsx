import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import PlayerBar from './PlayerBar';
import AudioEngine from './AudioEngine';

export default function Layout() {
  return (
    <div className="flex h-screen bg-obsidian-950 overflow-hidden">
      <AudioEngine />

      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col border-r border-white/5">
        <Sidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <Outlet />
        </div>

        {/* Player bar pinned to bottom */}
        <div className="flex-shrink-0">
          <PlayerBar />
        </div>
      </main>
    </div>
  );
}
