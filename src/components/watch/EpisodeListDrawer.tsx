import React, { useState } from 'react';
import { Search, X, CheckCircle2, Play } from 'lucide-react';
import { Episode, Anime } from '../../types/anime';
import { EpisodeCard } from '../common/EpisodeCard';
import { useApp } from '../../context/AppContext';

interface EpisodeListDrawerProps {
  anime: Anime;
  currentEpisodeId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const EpisodeListDrawer: React.FC<EpisodeListDrawerProps> = ({
  anime,
  currentEpisodeId,
  isOpen,
  onClose,
}) => {
  const [filterSearch, setFilterSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const { history } = useApp();

  const isEpisodeWatched = (epId: string) => {
    return history.some((h) => h.animeId === anime.id && h.episodeId === epId);
  };

  const filteredEpisodes = anime.episodes
    .filter((ep) =>
      ep.title.toLowerCase().includes(filterSearch.toLowerCase()) ||
      ep.episodeNumber.toString().includes(filterSearch)
    )
    .sort((a, b) =>
      sortOrder === 'asc'
        ? a.episodeNumber - b.episodeNumber
        : b.episodeNumber - a.episodeNumber
    );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div
        className="w-full max-w-md bg-dark-surface border-l border-dark-border h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-dark-border flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Daftar Semua Episode</h3>
            <p className="text-[11px] text-gray-400 truncate max-w-xs">{anime.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-dark-hover"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Sort */}
        <div className="p-3 border-b border-dark-border space-y-2 bg-dark-card/50">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari episode (misal: 1, 5, 12)..."
              value={filterSearch}
              onChange={(e) => setFilterSearch(e.target.value)}
              className="w-full bg-dark-surface text-xs text-gray-200 placeholder-gray-500 pl-8 pr-3 py-1.5 rounded-lg border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{filteredEpisodes.length} Episode</span>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="text-brand-400 hover:underline font-semibold"
            >
              Urutan: {sortOrder === 'asc' ? 'Terlama' : 'Terbaru'}
            </button>
          </div>
        </div>

        {/* Episode List Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredEpisodes.map((ep) => {
            const isActive =
              ep.id === currentEpisodeId ||
              ep.episodeNumber.toString() === currentEpisodeId;
            const watched = isEpisodeWatched(ep.id);

            return (
              <div key={ep.id} onClick={onClose}>
                <EpisodeCard
                  animeId={anime.id}
                  animeSlug={anime.slug || anime.id}
                  episode={ep}
                  isActive={isActive}
                  isWatched={watched}
                  compact={true}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
