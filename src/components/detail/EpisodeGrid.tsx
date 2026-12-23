import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, LayoutGrid, List as ListIcon, Play, CheckCircle2 } from 'lucide-react';
import { Episode, Anime } from '../../types/anime';
import { useApp } from '../../context/AppContext';

interface EpisodeGridProps {
  anime: Anime;
}

export const EpisodeGrid: React.FC<EpisodeGridProps> = ({ anime }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const { history } = useApp();

  const isWatched = (epId: string) => {
    return history.some((h) => h.animeId === anime.id && h.episodeId === epId);
  };

  const filteredEpisodes = anime.episodes
    .filter((ep) =>
      ep.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.episodeNumber.toString().includes(searchTerm)
    )
    .sort((a, b) =>
      sortAsc
        ? a.episodeNumber - b.episodeNumber
        : b.episodeNumber - a.episodeNumber
    );

  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-2xl p-5 lg:p-6 shadow-xl">
      {/* Header with Search and View Options */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
            <Play className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              Daftar Episode
            </h3>
            <p className="text-[11px] text-gray-400">
              Total {anime.episodes.length} Episode tersedia
            </p>
          </div>
        </div>

        {/* Search & Mode Bar */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari episode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-dark-card text-xs text-gray-200 placeholder-gray-500 pl-8 pr-3 py-1.5 rounded-lg border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="px-3 py-1.5 rounded-lg bg-dark-card hover:bg-dark-hover border border-dark-border text-xs font-semibold text-gray-300 transition-colors"
          >
            {sortAsc ? '1 → N' : 'N → 1'}
          </button>

          <div className="flex items-center bg-dark-card border border-dark-border rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-brand-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Tampilan Grid"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-brand-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Tampilan List"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
          {filteredEpisodes.map((ep) => {
            const watched = isWatched(ep.id);

            return (
              <Link
                key={ep.id}
                to={`/watch/${anime.slug || anime.id}/${ep.slug || ep.episodeNumber}`}
                className={`relative group flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                  watched
                    ? 'bg-dark-card/60 border-dark-border text-emerald-400 hover:border-brand-500'
                    : 'bg-dark-card border-dark-border text-gray-200 hover:bg-brand-600 hover:text-white hover:border-brand-500 shadow-sm'
                }`}
              >
                <span className="text-xs font-black">EP</span>
                <span className="text-base font-extrabold">{ep.episodeNumber}</span>
                {watched && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 absolute top-1.5 right-1.5" />
                )}
              </Link>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-2">
          {filteredEpisodes.map((ep) => {
            const watched = isWatched(ep.id);

            return (
              <Link
                key={ep.id}
                to={`/watch/${anime.slug || anime.id}/${ep.slug || ep.episodeNumber}`}
                className="flex items-center justify-between p-3 rounded-xl bg-dark-card border border-dark-border hover:border-brand-500/50 hover:bg-dark-hover transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-dark-surface border border-dark-border flex items-center justify-center text-xs font-bold text-gray-300 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                    {ep.episodeNumber}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-200 group-hover:text-brand-400 transition-colors">
                      {ep.title}
                    </h4>
                    <span className="text-[11px] text-gray-400">
                      Rilis: {ep.releasedAt} • Durasi: {ep.duration || '24m'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {watched && (
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Ditonton
                    </span>
                  )}
                  <div className="w-8 h-8 rounded-lg bg-dark-surface group-hover:bg-brand-600 text-gray-400 group-hover:text-white flex items-center justify-center transition-colors">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
