import { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import api from '../lib/api';
import SongRow from '../components/SongRow';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) { setResults([]); setSearched(false); return; }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/songs?search=${encodeURIComponent(query)}&limit=30`);
        setResults(data.songs);
        setSearched(true);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  return (
    <div className="p-6 animate-fade-in">
      {/* Search bar */}
      <div className="relative max-w-2xl mb-8">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search songs, artists, albums..."
          className="w-full bg-obsidian-800 border border-white/10 focus:border-violet-bright rounded-2xl pl-12 pr-12 py-4 text-white placeholder-white/20 outline-none transition-all duration-200 focus:shadow-glow-violet text-lg"
        />
        {query && (
          <button onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
            <X size={18} />
          </button>
        )}
        {loading && <Loader2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-violet-soft animate-spin" />}
      </div>

      {/* Results */}
      {searched && (
        <div>
          <p className="text-white/30 text-sm mb-4">
            {results.length > 0 ? `${results.length} results for "${query}"` : `No results for "${query}"`}
          </p>

          {results.length > 0 && (
            <div className="space-y-0.5">
              <div className="flex items-center gap-3 px-3 pb-2 border-b border-white/5 text-xs text-white/20 uppercase tracking-wider mb-1">
                <div className="w-6" /><div className="w-10" />
                <div className="flex-1">Title</div>
                <div className="w-40 hidden md:block">Album</div>
                <div className="w-20 hidden lg:block">Genre</div>
                <div className="w-10 text-right">Time</div>
                <div className="w-8" />
              </div>
              {results.map((song, i) => (
                <SongRow key={song._id} song={song} index={i} queue={results} />
              ))}
            </div>
          )}

          {results.length === 0 && (
            <div className="flex flex-col items-center py-20 text-white/20">
              <Search size={48} className="mb-4 opacity-30" />
              <p className="text-lg font-display">No songs found</p>
              <p className="text-sm mt-1">Try different keywords</p>
            </div>
          )}
        </div>
      )}

      {!searched && !loading && (
        <div className="flex flex-col items-center py-20 text-white/15">
          <div className="w-20 h-20 rounded-full bg-obsidian-800 flex items-center justify-center mb-6 border border-white/5">
            <Search size={32} className="opacity-40" />
          </div>
          <p className="text-xl font-display text-white/20">Start searching</p>
          <p className="text-sm mt-2 text-white/10">Search by song title, artist or album</p>
        </div>
      )}
    </div>
  );
}
