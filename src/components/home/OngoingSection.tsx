import React, { useState } from 'react';
import { Anime } from '../../types/anime';
import { AnimeCard } from '../common/AnimeCard';
import { SectionHeader } from '../common/SectionHeader';
import { Flame, Sparkles } from 'lucide-react';

interface OngoingSectionProps {
  animeList: Anime[];
}

export const OngoingSection: React.FC<OngoingSectionProps> = ({ animeList }) => {
  const [filter, setFilter] = useState<'all' | 'top_score' | 'action'>('all');

  const filtered = animeList.filter((anime) => {
    if (filter === 'top_score') return anime.score >= 8.5;
    if (filter === 'action') return anime.genres.includes('Action');
    return true;
  });

  return (
    <section className="mb-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-rose-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(244,63,94,0.6)]">
            <Flame className="w-5 h-5 fill-white" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide flex items-center gap-2">
              Anime Ongoing Terbaru
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Rilis episode baru Subtitle Indonesia setiap hari
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-dark-surface/80 p-1 rounded-xl border border-white/5 self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'all'
                ? 'bg-brand-600 text-white shadow-[0_0_10px_rgba(244,63,94,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('top_score')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'top_score'
                ? 'bg-brand-600 text-white shadow-[0_0_10px_rgba(244,63,94,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Rating 8.5+
          </button>
          <button
            onClick={() => setFilter('action')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              filter === 'action'
                ? 'bg-brand-600 text-white shadow-[0_0_10px_rgba(244,63,94,0.6)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Action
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
