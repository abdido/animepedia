import React, { useState } from 'react';
import { Anime } from '../../types/anime';
import { AnimeCard } from '../common/AnimeCard';
import { CheckCircle2, Sparkles, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CompletedSectionProps {
  animeList: Anime[];
}

export const CompletedSection: React.FC<CompletedSectionProps> = ({ animeList }) => {
  const [filter, setFilter] = useState<'all' | 'masterpiece' | 'fantasy'>('all');

  const filtered = animeList.filter((anime) => {
    if (filter === 'masterpiece') return anime.score >= 8.7;
    if (filter === 'fantasy') return anime.genres.includes('Fantasy');
    return true;
  });

  return (
    <section className="mb-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]">
            <CheckCircle2 className="w-5 h-5 fill-white" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide flex items-center gap-2">
              Anime Tamat (Complete Series)
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Siap maraton full episode lengkap dengan link Batch Download
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-dark-surface/80 p-1 rounded-xl border border-white/5 self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'all'
                ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('masterpiece')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'masterpiece'
                ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Masterpiece (8.7+)
          </button>
          <button
            onClick={() => setFilter('fantasy')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'fantasy'
                ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Fantasy & Isekai
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
        {filtered.map((anime) => (
          <AnimeCard key={anime.id} anime={anime} showEpisodeBadge={true} />
        ))}
      </div>
    </section>
  );
};
