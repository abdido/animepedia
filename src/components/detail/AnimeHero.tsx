import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Star,
  Bookmark,
  Share2,
  Tv,
  Film,
  Calendar,
  Layers,
  Clock,
  Check,
} from 'lucide-react';
import { Anime } from '../../types/anime';
import { useApp } from '../../context/AppContext';

interface AnimeHeroProps {
  anime: Anime;
}

export const AnimeHero: React.FC<AnimeHeroProps> = ({ anime }) => {
  const { isBookmarked, toggleAnimeBookmark, openTrailer } = useApp();
  const bookmarked = isBookmarked(anime.id);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: anime.title,
          text: `Nonton anime ${anime.title} Subtitle Indonesia gratis di AnimePedia!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 3000);
    }
  };

  const firstEpisodeSlug =
    anime.episodes.length > 0
      ? anime.episodes[0].slug || anime.episodes[0].episodeNumber
      : '1';

  return (
    <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-dark-surface border border-dark-border shadow-2xl mb-8">
      {/* Background Banner with Gradient Filter */}
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <img
          src={anime.banner || anime.poster}
          alt={anime.title}
          className="w-full h-full object-cover filter blur-[2px] brightness-50 transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-transparent" />
      </div>

      {/* Main Content Container Over Backdrop */}
      <div className="relative px-6 pb-8 -mt-36 sm:-mt-44 md:-mt-48 z-10">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          {/* Poster Image */}
          <div className="relative w-44 sm:w-52 md:w-60 aspect-[3/4] rounded-2xl overflow-hidden bg-dark-card border-2 border-dark-border/80 shadow-2xl shrink-0 mx-auto md:mx-0">
            <img
              src={anime.poster}
              alt={anime.title}
              className="w-full h-full object-cover"
            />
            {/* Score Float */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-dark-bg/90 backdrop-blur-md border border-dark-border text-amberGold px-2.5 py-1 rounded-lg text-xs font-bold shadow-md">
              <Star className="w-3.5 h-3.5 fill-amberGold" />
              <span>{anime.score}</span>
            </div>
            {/* Status Float */}
            <div className="absolute top-2.5 right-2.5">
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md ${
                  anime.status === 'Ongoing'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-brand-600 text-white'
                }`}
              >
                {anime.status}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            {/* Titles */}
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {anime.title}
              </h1>
              {anime.japaneseTitle && (
                <p className="text-xs sm:text-sm text-gray-400 font-medium mt-1">
                  {anime.japaneseTitle}{' '}
                  {anime.englishTitle ? `• ${anime.englishTitle}` : ''}
                </p>
              )}
            </div>

            {/* Quick Metadata Badges */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs">
              <span className="bg-dark-card text-brand-400 border border-brand-500/30 px-3 py-1 rounded-lg font-bold">
                {anime.type}
              </span>
              <span className="bg-dark-card text-cyan-400 border border-dark-border px-3 py-1 rounded-lg font-semibold flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                {anime.totalEpisodes} Episode
              </span>
              <span className="bg-dark-card text-gray-300 border border-dark-border px-3 py-1 rounded-lg font-semibold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                {anime.season || 'TBA'} {anime.year}
              </span>
              <span className="bg-dark-card text-gray-300 border border-dark-border px-3 py-1 rounded-lg font-semibold flex items-center gap-1">
                <Film className="w-3.5 h-3.5 text-gray-400" />
                {anime.studio}
              </span>
              <span className="bg-dark-card text-gray-300 border border-dark-border px-3 py-1 rounded-lg font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                {anime.duration}
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 pt-1">
              {anime.genres.map((g) => (
                <Link
                  key={g}
                  to={`/browse?genre=${g.toLowerCase()}`}
                  className="px-2.5 py-1 rounded-md bg-dark-card hover:bg-brand-600/30 hover:text-white border border-dark-border text-gray-300 transition-all text-xs"
                >
                  {g}
                </Link>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3">
              <Link
                to={`/watch/${anime.slug || anime.id}/${firstEpisodeSlug}`}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-glow-red hover:scale-105 transition-all"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>Nonton Episode 1</span>
              </Link>

              {anime.trailerYoutubeId && (
                <button
                  onClick={() => openTrailer(anime.trailerYoutubeId!)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-dark-card hover:bg-dark-hover text-white font-semibold text-sm border border-dark-border transition-all"
                >
                  <Tv className="w-4 h-4 text-cyan-400" />
                  <span>Trailer</span>
                </button>
              )}

              <button
                onClick={() => toggleAnimeBookmark(anime)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  bookmarked
                    ? 'bg-brand-600 text-white border-brand-500 shadow-glow-red'
                    : 'bg-dark-card hover:bg-dark-hover text-gray-300 border-dark-border'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-white' : ''}`} />
                <span>{bookmarked ? 'Tersimpan' : 'Bookmark'}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white font-semibold text-sm border border-dark-border transition-all"
                title="Bagikan Tautan"
              >
                {copiedToast ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Link Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Bagikan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
