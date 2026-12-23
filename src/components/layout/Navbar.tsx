import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Bookmark,
  History,
  Calendar,
  Layers,
  Sparkles,
  Menu,
  X,
  PlayCircle,
  Star,
  Flame,
  ArrowRight,
  Dice5,
  Bell,
  SlidersHorizontal,
  Compass,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { filterAnime, getAllAnime } from '../../services/animeService';
import { Anime } from '../../types/anime';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookmarks, history } = useApp();

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Anime[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.querySelector('input')?.focus();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Live suggestions
  useEffect(() => {
    if (query.trim().length >= 2) {
      const results = filterAnime({ search: query }).slice(0, 6);
      setSuggestions(results);
      setIsSearchOpen(true);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  // Click outside search
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/browse?search=${encodeURIComponent(query.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const handleRandomAnime = () => {
    const all = getAllAnime();
    if (all.length > 0) {
      const random = all[Math.floor(Math.random() * all.length)];
      navigate(`/anime/${random.slug || random.id}`);
    }
  };

  const navLinks = [
    { label: 'Beranda', path: '/' },
    { label: 'Ongoing', path: '/browse?status=Ongoing' },
    { label: 'Anime Tamat', path: '/browse?status=Completed' },
    { label: 'Jadwal Rilis', path: '/jadwal' },
    { label: 'Daftar A-Z', path: '/anime-list' },
    { label: 'Genre', path: '/browse' },
  ];

  const trendingTags = [
    'Solo Leveling',
    'One Piece',
    'Jujutsu Kaisen',
    'DanDaDan',
    'Demon Slayer',
    'Frieren',
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-brand-900/90 via-dark-surface to-brand-900/90 border-b border-brand-500/20 text-[11px] text-gray-300 py-1 px-4 overflow-hidden hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="flex items-center gap-1 bg-brand-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse shrink-0">
              <Flame className="w-3 h-3 fill-white" /> UPDATE
            </span>
            <div className="truncate text-gray-300 font-medium">
              🔥 Solo Leveling Episode 12 Sub Indo • One Piece Episode 1118 • DanDaDan Episode 8 • Jadwal Tayang Musim Ini Tersedia!
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 text-[11px] text-gray-400">
            <button
              onClick={handleRandomAnime}
              className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
            >
              <Dice5 className="w-3.5 h-3.5" />
              <span>Anime Acak (Gacha)</span>
            </button>
            <span className="text-gray-600">•</span>
            <span className="text-emerald-400 font-medium">Server Online (Fast HD)</span>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'glass-header py-2.5 shadow-2xl'
            : 'bg-gradient-to-b from-dark-bg/95 via-dark-bg/70 to-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-rose-500 to-amber-500 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.5)] group-hover:scale-105 transition-transform duration-300">
                  <PlayCircle className="w-6 h-6 text-white fill-white" />
                  <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-black tracking-tight text-white group-hover:text-brand-400 transition-colors">
                      ANIME<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-amber-400">PEDIA</span>
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-600/30 text-brand-400 border border-brand-500/40">
                      VIP
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 -mt-1 font-medium tracking-wide">
                    Streaming Sub Indo Gratis
                  </span>
                </div>
              </Link>

              {/* Desktop Nav Links with sleek glass pills */}
              <nav className="hidden lg:flex items-center gap-1 bg-dark-surface/60 border border-white/5 p-1 rounded-xl backdrop-blur-md">
                {navLinks.map((link) => {
                  const isActive =
                    location.pathname === link.path ||
                    (link.path !== '/' && location.pathname + location.search === link.path);

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-brand-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                          : 'text-gray-300 hover:text-white hover:bg-dark-hover'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2.5 flex-1 max-w-md justify-end">
              {/* Search Box */}
              <div ref={searchRef} className="relative w-full max-w-xs sm:max-w-sm">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setIsSearchOpen(true)}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari anime..."
                    className="w-full bg-dark-surface/90 text-xs sm:text-sm text-gray-200 placeholder-gray-500 pl-9 pr-14 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all shadow-inner backdrop-blur-md"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  
                  {/* Ctrl+K badge */}
                  <span className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-dark-card border border-dark-border text-gray-400">
                    ⌘K
                  </span>
                </form>

                {/* Instant Search Suggestions & Trending Dropdown */}
                {isSearchOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-dark-surface/98 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {/* Trending search tags if query is short */}
                    {query.trim().length < 2 && (
                      <div className="p-3 border-b border-white/5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                          <Flame className="w-3.5 h-3.5 text-brand-500" />
                          <span>Paling Sering Dicari</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {trendingTags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => {
                                setQuery(tag);
                                navigate(`/browse?search=${encodeURIComponent(tag)}`);
                                setIsSearchOpen(false);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-dark-card hover:bg-brand-600/30 hover:text-white border border-dark-border text-[11px] text-gray-300 transition-all"
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {suggestions.length > 0 && (
                      <div className="divide-y divide-white/5 max-h-80 overflow-y-auto">
                        <div className="p-2.5 bg-dark-card/60 flex items-center justify-between text-xs text-gray-400">
                          <span className="font-bold">Hasil Rekomendasi</span>
                          <span>{suggestions.length} ditemukan</span>
                        </div>

                        {suggestions.map((anime) => (
                          <Link
                            key={anime.id}
                            to={`/anime/${anime.slug || anime.id}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="flex items-center gap-3 p-2.5 hover:bg-dark-hover transition-colors group"
                          >
                            <img
                              src={anime.poster}
                              alt={anime.title}
                              className="w-10 h-14 object-cover rounded-lg shrink-0 bg-dark-card border border-white/10"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-gray-200 group-hover:text-brand-400 line-clamp-1">
                                {anime.title}
                              </div>
                              <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                                <span className="flex items-center text-amberGold font-bold">
                                  <Star className="w-3 h-3 fill-amberGold mr-0.5" />
                                  {anime.score}
                                </span>
                                <span>•</span>
                                <span className="text-cyan-400 font-semibold">{anime.type}</span>
                                <span>•</span>
                                <span>{anime.status}</span>
                              </div>
                            </div>
                          </Link>
                        ))}

                        <button
                          onClick={handleSearchSubmit}
                          className="w-full p-2.5 text-center text-xs font-bold text-brand-400 hover:bg-dark-hover flex items-center justify-center gap-1.5"
                        >
                          <span>Buka Semua Hasil untuk "{query}"</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Random Anime Gacha Button */}
              <button
                onClick={handleRandomAnime}
                title="Pilih Anime Acak (Gacha)"
                className="hidden sm:flex p-2 rounded-xl text-cyan-400 bg-dark-surface/90 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/40 transition-all items-center justify-center group"
              >
                <Dice5 className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              </button>

              {/* Riwayat Icon */}
              <Link
                to="/riwayat"
                title="Riwayat Tontonan"
                className="relative p-2 rounded-xl text-gray-300 hover:text-white bg-dark-surface/90 hover:bg-dark-hover border border-white/10 transition-all hidden sm:flex"
              >
                <History className="w-4 h-4" />
                {history.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {history.length > 9 ? '9+' : history.length}
                  </span>
                )}
              </Link>

              {/* Bookmark Icon */}
              <Link
                to="/bookmark"
                title="Bookmark Favorit"
                className="relative p-2 rounded-xl text-gray-300 hover:text-white bg-dark-surface/90 hover:bg-dark-hover border border-white/10 transition-all hidden sm:flex"
              >
                <Bookmark className="w-4 h-4" />
                {bookmarks.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(244,63,94,0.6)]">
                    {bookmarks.length > 9 ? '9+' : bookmarks.length}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-gray-300 hover:text-white bg-dark-surface border border-white/10"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 pb-2 border-t border-white/10 bg-dark-surface/98 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-top-3">
              <div className="grid grid-cols-2 gap-2 mb-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="px-3 py-2 rounded-xl text-xs font-bold bg-dark-card hover:bg-dark-hover text-gray-200 hover:text-brand-400 border border-white/5 flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <button
                  onClick={handleRandomAnime}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center gap-1.5"
                >
                  <Dice5 className="w-4 h-4" />
                  <span>Anime Acak</span>
                </button>
                <Link
                  to="/riwayat"
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-dark-card text-gray-200 flex items-center justify-center gap-1.5 border border-white/10"
                >
                  <History className="w-4 h-4 text-cyan-400" />
                  <span>Riwayat ({history.length})</span>
                </Link>
                <Link
                  to="/bookmark"
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-brand-600/20 text-brand-400 flex items-center justify-center gap-1.5 border border-brand-500/40"
                >
                  <Bookmark className="w-4 h-4 text-brand-400" />
                  <span>Bookmark ({bookmarks.length})</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
