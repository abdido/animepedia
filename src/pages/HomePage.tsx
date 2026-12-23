import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  CheckCircle2,
  Trophy,
  History,
  Play,
  Sparkles,
  ArrowRight,
  Compass,
  Zap,
  ShieldCheck,
  Film,
  Dice5,
  Tv,
} from 'lucide-react';
import {
  getFeaturedAnime,
  getOngoingAnime,
  getCompletedAnime,
  getTopRankedAnime,
  getAllAnime,
} from '../services/animeService';
import { GENRE_LIST } from '../data/genres';
import { useApp } from '../context/AppContext';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { OngoingSection } from '../components/home/OngoingSection';
import { CompletedSection } from '../components/home/CompletedSection';
import { Top10Rankings } from '../components/home/Top10Rankings';
import { ScheduleToday } from '../components/home/ScheduleToday';
import { Anime } from '../types/anime';
import { GenreItem } from '../data/genres';
import { useNavigate } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { history } = useApp();
  const featured: Anime[] = getFeaturedAnime();
  const ongoing: Anime[] = getOngoingAnime(12);
  const completed: Anime[] = getCompletedAnime(12);
  const top10: Anime[] = getTopRankedAnime(10);

  const lastWatched = history.length > 0 ? history[0] : null;

  const handleRandomGacha = () => {
    const all = getAllAnime();
    if (all.length > 0) {
      const random = all[Math.floor(Math.random() * all.length)];
      navigate(`/anime/${random.slug || random.id}`);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick Resume Bar if user has watched recently */}
        {lastWatched && (
          <div className="mb-8 p-4 rounded-3xl bg-gradient-to-r from-brand-900/60 via-dark-card to-dark-surface border border-brand-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.4)] backdrop-blur-xl animate-in fade-in">
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="w-12 h-12 rounded-2xl bg-brand-600/30 border border-brand-500/50 flex items-center justify-center text-brand-400 shrink-0 shadow-[0_0_15px_rgba(244,63,94,0.5)]">
                <History className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-black text-brand-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                  Lanjutkan Tontonan Terakhir
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                  {lastWatched.animeTitle} - Episode {lastWatched.episodeNumber}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Link
                to={`/watch/${lastWatched.animeId}/${lastWatched.episodeId}`}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-500 hover:to-rose-500 text-white text-xs font-black flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.6)] transition-all hover:scale-105"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Lanjutkan Menonton</span>
              </Link>
            </div>
          </div>
        )}

        {/* Hero Spotlight Carousel */}
        <HeroCarousel featuredAnime={featured} />

        {/* Quick Bento Hub / Discovery Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {/* Card 1: Anime Ongoing */}
          <Link
            to="/browse?status=Ongoing"
            className="p-4 rounded-2xl bg-gradient-to-br from-rose-900/40 via-dark-card to-dark-surface border border-rose-500/20 hover:border-rose-500/50 transition-all duration-300 group shadow-lg hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Flame className="w-5 h-5 fill-rose-500/40" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors">
              Anime Ongoing
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Update mingguan terbaru</p>
          </Link>

          {/* Card 2: Complete Series */}
          <Link
            to="/browse?status=Completed"
            className="p-4 rounded-2xl bg-gradient-to-br from-emerald-900/40 via-dark-card to-dark-surface border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-300 group shadow-lg hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5 fill-emerald-500/40" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
              Anime Tamat
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Siap maraton batch</p>
          </Link>

          {/* Card 3: Jadwal Rilis */}
          <Link
            to="/jadwal"
            className="p-4 rounded-2xl bg-gradient-to-br from-cyan-900/40 via-dark-card to-dark-surface border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 group shadow-lg hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Tv className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
              Jadwal Rilis
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Jadwal tayang harian</p>
          </Link>

          {/* Card 4: Gacha Anime Acak */}
          <button
            onClick={handleRandomGacha}
            className="p-4 rounded-2xl bg-gradient-to-br from-amber-900/40 via-dark-card to-dark-surface border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 group shadow-lg text-left hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:rotate-45 transition-transform">
              <Dice5 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
              Anime Acak
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Bingung mau nonton apa?</p>
          </button>
        </div>

        {/* Genre Quick Filter Bar */}
        <div className="mb-12 pb-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-300">
              <Compass className="w-4 h-4 text-brand-500" />
              <span>Jelajah Kategori Populer</span>
            </div>
            <Link
              to="/browse"
              className="text-xs text-brand-400 hover:underline flex items-center gap-1 font-bold"
            >
              Semua Genre <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {GENRE_LIST.slice(0, 14).map((genre: GenreItem) => (
              <Link
                key={genre.id}
                to={`/browse?genre=${genre.id}`}
                className="px-4 py-2 rounded-xl bg-white/[0.03] hover:bg-brand-600 hover:text-white border border-white/10 text-xs font-bold text-gray-300 whitespace-nowrap transition-all duration-200 flex items-center gap-2 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 group-hover:bg-white"></span>
                <span>{genre.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Schedule Today Banner */}
        <ScheduleToday />

        {/* Main Content Layout (Left: Ongoing & Completed, Right: Top 10 Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column (3 spans) */}
          <div className="lg:col-span-3 space-y-2">
            {/* Ongoing Section */}
            <OngoingSection animeList={ongoing} />

            {/* Completed Section */}
            <CompletedSection animeList={completed} />
          </div>

          {/* Right Column: Top 10 Rankings */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <Top10Rankings topAnime={top10} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
