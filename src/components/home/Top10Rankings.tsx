import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Star, TrendingUp, Sparkles, Award } from 'lucide-react';
import { Anime } from '../../types/anime';

interface Top10RankingsProps {
  topAnime: Anime[];
}

export const Top10Rankings: React.FC<Top10RankingsProps> = ({ topAnime }) => {
  return (
    <div className="bg-gradient-to-b from-dark-surface/95 to-dark-card/95 border border-white/10 rounded-3xl p-5 lg:p-6 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-black flex items-center justify-center font-black shadow-[0_0_20px_rgba(245,158,11,0.5)]">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-white tracking-wide">
              Top 10 Anime Terbaik
            </h3>
            <p className="text-[11px] text-gray-400">Peringkat skor anime tertinggi</p>
          </div>
        </div>
        <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          Live MAL
        </span>
      </div>

      {/* List items */}
      <div className="space-y-2.5">
        {topAnime.slice(0, 10).map((anime, index) => {
          const rank = index + 1;
          const isRank1 = rank === 1;
          const isRank2 = rank === 2;
          const isRank3 = rank === 3;

          const rankBadgeStyle = isRank1
            ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black shadow-[0_0_15px_rgba(245,158,11,0.7)]'
            : isRank2
            ? 'bg-gradient-to-r from-slate-200 to-gray-400 text-black font-black shadow-[0_0_10px_rgba(203,213,225,0.5)]'
            : isRank3
            ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-amber-100 font-black shadow-[0_0_10px_rgba(180,83,9,0.5)]'
            : 'bg-dark-card text-gray-400 font-bold border border-white/5';

          return (
            <Link
              key={anime.id}
              to={`/anime/${anime.slug || anime.id}`}
              className={`flex items-center gap-3 p-2 rounded-2xl transition-all duration-200 group border ${
                isRank1
                  ? 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20'
                  : 'bg-white/[0.02] border-transparent hover:bg-white/[0.06] hover:border-white/10'
              }`}
            >
              {/* Rank Number */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ${rankBadgeStyle}`}
              >
                {rank}
              </div>

              {/* Poster Thumbnail */}
              <img
                src={anime.poster}
                alt={anime.title}
                className="w-11 h-14 object-cover rounded-xl shrink-0 bg-dark-card border border-white/10 group-hover:scale-105 transition-transform"
              />

              {/* Title & Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-200 group-hover:text-brand-400 line-clamp-1 transition-colors">
                  {anime.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                  <span className="flex items-center text-amberGold font-black">
                    <Star className="w-3 h-3 fill-amberGold mr-0.5" />
                    {anime.score}
                  </span>
                  <span>•</span>
                  <span className="text-cyan-400 font-semibold">{anime.type}</span>
                  <span>•</span>
                  <span className="truncate max-w-[80px]">{anime.genres[0]}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
