import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Play, Bookmark, Clock, Film, Sparkles } from 'lucide-react';
import { Anime } from '../../types/anime';
import { useApp } from '../../context/AppContext';

interface AnimeCardProps {
  anime: Anime;
  showEpisodeBadge?: boolean;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({
  anime,
  showEpisodeBadge = true,
}) => {
  const { isBookmarked, toggleAnimeBookmark } = useApp();
  const bookmarked = isBookmarked(anime.id);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleAnimeBookmark(anime);
  };

  const firstEpSlug =
    anime.episodes && anime.episodes.length > 0
      ? anime.episodes[0].slug || anime.episodes[0].episodeNumber
      : '1';

  return (
    <div className="group relative flex flex-col bg-gradient-to-b from-dark-surface/95 to-dark-card/95 border border-white/10 rounded-2xl overflow-hidden card-hover-effect shine-sweep shadow-lg">
      {/* Poster Image Container */}
      <Link
        to={`/anime/${anime.slug || anime.id}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-dark-card block"
      >
        <img
          src={anime.poster}
          alt={anime.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Ambient Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />

        {/* Score Badge (Top Left) */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-black/70 backdrop-blur-md border border-white/10 text-amberGold px-2.5 py-0.5 rounded-lg text-xs font-black shadow-lg">
          <Star className="w-3 h-3 fill-amberGold" />
          <span>{anime.score.toFixed(1)}</span>
        </div>

        {/* Format / Type Badge (Top Right) */}
        <div className="absolute top-2.5 right-2.5">
          <span className="bg-brand-600/90 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg shadow-md backdrop-blur-md">
            {anime.type}
          </span>
        </div>

        {/* Hover Center Play Button with Neon Glow */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[1.5px]">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-[0_0_25px_rgba(244,63,94,0.8)] transform scale-50 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </div>

        {/* Quick Bookmark Action Button */}
        <button
          onClick={handleBookmarkClick}
          title={bookmarked ? 'Hapus Bookmark' : 'Simpan ke Bookmark'}
          className={`absolute bottom-2.5 right-2.5 p-2 rounded-xl backdrop-blur-md border transition-all duration-200 z-10 ${
            bookmarked
              ? 'bg-brand-600 text-white border-brand-500 shadow-[0_0_15px_rgba(244,63,94,0.8)]'
              : 'bg-black/60 text-gray-300 border-white/10 hover:text-white hover:bg-brand-600'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-white' : ''}`} />
        </button>

        {/* Episode / Status Tag (Bottom Left) */}
        {showEpisodeBadge && (
          <div className="absolute bottom-2.5 left-2.5 z-10">
            <span className="bg-black/80 backdrop-blur-md text-cyan-300 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded-lg">
              {anime.status === 'Ongoing'
                ? `Ep ${anime.currentEpisode || anime.episodes.length} Sub Indo`
                : `${anime.totalEpisodes} Eps (Tamat)`}
            </span>
          </div>
        )}
      </Link>

      {/* Card Info Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <Link
            to={`/anime/${anime.slug || anime.id}`}
            className="text-xs sm:text-sm font-bold text-gray-100 line-clamp-2 hover:text-brand-400 transition-colors leading-snug"
            title={anime.title}
          >
            {anime.title}
          </Link>

          {/* Genres Chips */}
          <div className="flex flex-wrap gap-1 mt-2">
            {anime.genres.slice(0, 2).map((genre) => (
              <Link
                key={genre}
                to={`/browse?genre=${genre.toLowerCase()}`}
                className="text-[10px] font-medium text-gray-400 bg-white/5 hover:bg-brand-600/30 hover:text-brand-300 px-2 py-0.5 rounded-md border border-white/5 transition-colors"
              >
                {genre}
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
          <span className="flex items-center gap-1 truncate max-w-[100px]" title={anime.studio}>
            <Film className="w-3 h-3 text-gray-500 shrink-0" />
            <span className="truncate">{anime.studio}</span>
          </span>
          {anime.status === 'Ongoing' && anime.releaseDay ? (
            <span className="text-emerald-400 flex items-center gap-1 font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {anime.releaseDay}
            </span>
          ) : (
            <span className="text-gray-400 font-semibold shrink-0">{anime.year}</span>
          )}
        </div>
      </div>
    </div>
  );
};
