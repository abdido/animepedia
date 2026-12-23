import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Star,
  Info,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Tv,
  Calendar,
  Sparkles,
  Flame,
} from 'lucide-react';
import { Anime } from '../../types/anime';
import { useApp } from '../../context/AppContext';

interface HeroCarouselProps {
  featuredAnime: Anime[];
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ featuredAnime }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const { isBookmarked, toggleAnimeBookmark, openTrailer } = useApp();

  const SLIDE_DURATION = 7000; // 7 seconds

  // Auto slide & progress timer
  useEffect(() => {
    if (featuredAnime.length <= 1) return;

    setProgress(0);
    const stepTime = 100;
    const increment = (stepTime / SLIDE_DURATION) * 100;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((idx) => (idx + 1) % featuredAnime.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepTime);

    return () => clearInterval(progressTimer);
  }, [currentIndex, featuredAnime.length]);

  if (!featuredAnime || featuredAnime.length === 0) return null;

  const current = featuredAnime[currentIndex];
  const bookmarked = isBookmarked(current.id);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredAnime.length) % featuredAnime.length);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredAnime.length);
    setProgress(0);
  };

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-dark-card border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] mb-12 group">
      {/* Background Banner with Dynamic Ambient Glow */}
      <div className="relative h-[460px] sm:h-[520px] lg:h-[580px] w-full overflow-hidden">
        <img
          key={current.id}
          src={current.banner || current.poster}
          alt={current.title}
          className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-transform duration-1000 filter brightness-90 animate-in fade-in zoom-in-95 duration-700"
        />

        {/* Cinematic Multi-Gradient Masks */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-transparent hidden md:block" />
        <div className="absolute inset-0 bg-radial-at-tl from-brand-600/15 via-transparent to-black/60" />
      </div>

      {/* Floating Spotlight Badge */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-2">
        <span className="flex items-center gap-1.5 bg-gradient-to-r from-brand-600 to-rose-600 text-white text-[11px] font-black px-3.5 py-1 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.7)] animate-pulse-glow">
          <Flame className="w-3.5 h-3.5 fill-white" />
          TRENDING #{(currentIndex + 1)} HARI INI
        </span>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14 z-20">
        <div className="max-w-3xl space-y-4">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md text-amberGold border border-amber-500/30 text-xs font-black px-3 py-1 rounded-xl shadow-md">
              <Star className="w-3.5 h-3.5 fill-amberGold" />
              {current.score}
            </span>
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold px-3 py-1 rounded-xl backdrop-blur-md">
              {current.type}
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-xl backdrop-blur-md">
              {current.status === 'Ongoing'
                ? `Ep ${current.currentEpisode || current.episodes.length} Sub Indo`
                : `${current.totalEpisodes} Eps (Tamat)`}
            </span>
            <span className="bg-white/10 text-gray-200 border border-white/10 text-xs font-medium px-3 py-1 rounded-xl backdrop-blur-md hidden sm:inline">
              {current.studio}
            </span>
          </div>

          {/* Anime Title */}
          <div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              {current.title}
            </h1>
            {current.japaneseTitle && (
              <p className="text-xs sm:text-sm text-gray-300 font-medium mt-1 tracking-wider opacity-90">
                {current.japaneseTitle} • {current.season} {current.year}
              </p>
            )}
          </div>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm text-gray-200 line-clamp-2 md:line-clamp-3 leading-relaxed max-w-2xl drop-shadow-md">
            {current.synopsis}
          </p>

          {/* Genres Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.genres.map((g) => (
              <Link
                key={g}
                to={`/browse?genre=${g.toLowerCase()}`}
                className="text-xs font-semibold text-gray-200 bg-white/10 hover:bg-brand-600 hover:text-white px-3 py-1 rounded-lg backdrop-blur-md border border-white/10 transition-all"
              >
                {g}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              to={`/watch/${current.slug || current.id}/1`}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-500 hover:to-rose-500 text-white font-extrabold text-sm shadow-[0_0_25px_rgba(244,63,94,0.6)] hover:scale-105 active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Nonton Sekarang</span>
            </Link>

            {current.trailerYoutubeId && (
              <button
                onClick={() => openTrailer(current.trailerYoutubeId!)}
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md border border-white/15 transition-all"
              >
                <Tv className="w-4 h-4 text-cyan-400" />
                <span>Trailer</span>
              </button>
            )}

            <button
              onClick={() => toggleAnimeBookmark(current)}
              className={`flex items-center gap-2 px-4 py-3.5 rounded-2xl font-bold text-sm backdrop-blur-md border transition-all ${
                bookmarked
                  ? 'bg-brand-600 text-white border-brand-500 shadow-[0_0_20px_rgba(244,63,94,0.6)]'
                  : 'bg-white/10 hover:bg-white/20 text-gray-200 border-white/15'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-white' : ''}`} />
              <span>{bookmarked ? 'Tersimpan' : 'Bookmark'}</span>
            </button>

            <Link
              to={`/anime/${current.slug || current.id}`}
              className="flex items-center gap-1.5 px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white font-bold text-sm backdrop-blur-md border border-white/15 transition-all"
            >
              <Info className="w-4 h-4 text-gray-300" />
              <span>Info</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Right Thumbnail Carousel Strip (Desktop) */}
      <div className="hidden xl:flex absolute bottom-8 right-8 z-30 items-center gap-2.5 bg-black/60 backdrop-blur-xl p-2 rounded-2xl border border-white/10">
        {featuredAnime.map((anime, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={anime.id}
              onClick={() => {
                setCurrentIndex(idx);
                setProgress(0);
              }}
              className={`relative w-14 h-20 rounded-xl overflow-hidden transition-all duration-300 ${
                isActive
                  ? 'ring-2 ring-brand-500 scale-105 shadow-[0_0_15px_rgba(244,63,94,0.8)]'
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={anime.poster}
                alt={anime.title}
                className="w-full h-full object-cover"
              />
              {isActive && (
                <div className="absolute inset-0 bg-brand-600/20 flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-2xl bg-black/50 hover:bg-brand-600 border border-white/10 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-30 hover:scale-110 active:scale-95"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-2xl bg-black/50 hover:bg-brand-600 border border-white/10 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-30 hover:scale-110 active:scale-95"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Top Countdown Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-30">
        <div
          className="h-full bg-gradient-to-r from-brand-600 to-amber-400 transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(244,63,94,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
