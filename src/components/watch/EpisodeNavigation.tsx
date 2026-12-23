import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, List, Info } from 'lucide-react';
import { Episode, Anime } from '../../types/anime';

interface EpisodeNavigationProps {
  anime: Anime;
  currentEpisode: Episode;
  onOpenEpisodeDrawer: () => void;
}

export const EpisodeNavigation: React.FC<EpisodeNavigationProps> = ({
  anime,
  currentEpisode,
  onOpenEpisodeDrawer,
}) => {
  const navigate = useNavigate();

  const currentIndex = anime.episodes.findIndex(
    (ep) => ep.id === currentEpisode.id || ep.episodeNumber === currentEpisode.episodeNumber
  );

  const prevEpisode = currentIndex > 0 ? anime.episodes[currentIndex - 1] : null;
  const nextEpisode =
    currentIndex < anime.episodes.length - 1 ? anime.episodes[currentIndex + 1] : null;

  const handleSelectEpisode = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const epId = e.target.value;
    const target = anime.episodes.find((ep) => ep.id === epId || ep.slug === epId);
    if (target) {
      navigate(`/watch/${anime.slug || anime.id}/${target.slug || target.episodeNumber}`);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-dark-surface/90 border border-dark-border rounded-xl">
      {/* Prev Episode Button */}
      <button
        disabled={!prevEpisode}
        onClick={() => {
          if (prevEpisode) {
            navigate(
              `/watch/${anime.slug || anime.id}/${prevEpisode.slug || prevEpisode.episodeNumber}`
            );
          }
        }}
        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
          prevEpisode
            ? 'bg-dark-card hover:bg-brand-600 hover:text-white text-gray-200 border border-dark-border'
            : 'bg-dark-card/40 text-gray-600 border border-dark-border/40 cursor-not-allowed'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Episode</span> Sebelumnya
      </button>

      {/* Center: Dropdown & Drawer Trigger */}
      <div className="flex items-center gap-2">
        <select
          value={currentEpisode.id}
          onChange={handleSelectEpisode}
          className="bg-dark-card text-xs font-semibold text-gray-200 border border-dark-border rounded-lg px-3 py-2 focus:outline-none focus:border-brand-500 cursor-pointer"
        >
          {anime.episodes.map((ep) => (
            <option key={ep.id} value={ep.id}>
              Episode {ep.episodeNumber} {ep.episodeNumber === currentEpisode.episodeNumber ? '(Diputar)' : ''}
            </option>
          ))}
        </select>

        <button
          onClick={onOpenEpisodeDrawer}
          className="p-2 rounded-lg bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white border border-dark-border text-xs flex items-center gap-1.5"
          title="Daftar Episode"
        >
          <List className="w-4 h-4 text-brand-500" />
          <span className="hidden md:inline font-semibold">Semua Episode</span>
        </button>
      </div>

      {/* Next Episode Button */}
      <button
        disabled={!nextEpisode}
        onClick={() => {
          if (nextEpisode) {
            navigate(
              `/watch/${anime.slug || anime.id}/${nextEpisode.slug || nextEpisode.episodeNumber}`
            );
          }
        }}
        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
          nextEpisode
            ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-red'
            : 'bg-dark-card/40 text-gray-600 border border-dark-border/40 cursor-not-allowed'
        }`}
      >
        <span>Episode Berikutnya</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
