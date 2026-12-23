import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { filterAnime } from '../services/animeService';
import { GENRE_LIST, GenreItem } from '../data/genres';
import { AnimeStatus, AnimeType, AnimeSeason, Anime } from '../types/anime';
import { AnimeCard } from '../components/common/AnimeCard';

export const BrowsePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialGenre = searchParams.get('genre') || 'all';
  const initialStatus = (searchParams.get('status') as AnimeStatus) || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [genre, setGenre] = useState(initialGenre);
  const [status, setStatus] = useState<AnimeStatus | 'All'>(initialStatus);
  const [type, setType] = useState<AnimeType | 'All'>('All');
  const [season, setSeason] = useState<AnimeSeason | 'All'>('All');
  const [sortBy, setSortBy] = useState<'score' | 'popularity' | 'latest' | 'title'>('latest');

  // Sync params from URL
  useEffect(() => {
    const urlGenre = searchParams.get('genre');
    const urlStatus = searchParams.get('status') as AnimeStatus;
    const urlSearch = searchParams.get('search');

    if (urlGenre) setGenre(urlGenre);
    if (urlStatus) setStatus(urlStatus);
    if (urlSearch !== null) setSearch(urlSearch);
  }, [searchParams]);

  const filteredResults = filterAnime({
    search,
    genre,
    status,
    type,
    season,
    sortBy,
  });

  const handleResetFilters = () => {
    setSearch('');
    setGenre('all');
    setStatus('All');
    setType('All');
    setSeason('All');
    setSortBy('latest');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-brand-500 font-bold text-xs uppercase tracking-widest mb-1">
            <SlidersHorizontal className="w-4 h-4" />
            <span>FILTER & JELAJAH</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Eksplorasi Katalog Anime
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Temukan anime berdasarkan genre favorit, status rilis, musim tayang, dan tipe format.
          </p>
        </div>

        {/* Filter Control Box */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-5 mb-8 shadow-xl space-y-4">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Ketik judul anime, studio, atau karakter..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-dark-card text-xs sm:text-sm text-gray-200 placeholder-gray-500 pl-9 pr-4 py-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Filter Selectors Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {/* Genre Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                Genre
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full bg-dark-card text-xs text-gray-200 border border-dark-border rounded-lg p-2 focus:outline-none focus:border-brand-500"
              >
                <option value="all">Semua Genre</option>
                {GENRE_LIST.map((g: GenreItem) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as AnimeStatus | 'All')}
                className="w-full bg-dark-card text-xs text-gray-200 border border-dark-border rounded-lg p-2 focus:outline-none focus:border-brand-500"
              >
                <option value="All">Semua Status</option>
                <option value="Ongoing">Ongoing (Tayang)</option>
                <option value="Completed">Completed (Tamat)</option>
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                Tipe Format
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AnimeType | 'All')}
                className="w-full bg-dark-card text-xs text-gray-200 border border-dark-border rounded-lg p-2 focus:outline-none focus:border-brand-500"
              >
                <option value="All">Semua Format</option>
                <option value="TV">TV Series</option>
                <option value="Movie">Movie</option>
                <option value="OVA">OVA</option>
                <option value="ONA">ONA</option>
                <option value="Special">Special</option>
              </select>
            </div>

            {/* Season Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                Musim Tayang
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as AnimeSeason | 'All')}
                className="w-full bg-dark-card text-xs text-gray-200 border border-dark-border rounded-lg p-2 focus:outline-none focus:border-brand-500"
              >
                <option value="All">Semua Musim</option>
                <option value="Winter">Winter (Dingin)</option>
                <option value="Spring">Spring (Semi)</option>
                <option value="Summer">Summer (Panas)</option>
                <option value="Fall">Fall (Gugur)</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                Urutkan Berdasarkan
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'score' | 'popularity' | 'latest' | 'title')
                }
                className="w-full bg-dark-card text-xs text-gray-200 border border-dark-border rounded-lg p-2 focus:outline-none focus:border-brand-500"
              >
                <option value="latest">Terbaru Rilis</option>
                <option value="score">Skor Tertinggi</option>
                <option value="popularity">Paling Populer</option>
                <option value="title">Judul (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Reset Action */}
          <div className="flex items-center justify-between pt-2 border-t border-dark-border text-xs text-gray-400">
            <span>
              Menampilkan <b className="text-white">{filteredResults.length}</b> anime
            </span>
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-brand-400 hover:text-brand-300 font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          </div>
        </div>

        {/* Results Grid */}
        {filteredResults.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
            {filteredResults.map((anime: Anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-gray-400 bg-dark-surface rounded-2xl border border-dark-border p-8">
            <Filter className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">
              Tidak Ada Anime yang Cocok
            </h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-4">
              Coba sesuaikan kata kunci pencarian atau ubah filter genre/status untuk menemukan anime lainnya.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl shadow-glow-red"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
