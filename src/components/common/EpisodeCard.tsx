import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, CheckCircle2 } from 'lucide-react';
import { Episode } from '../../types/anime';

interface EpisodeCardProps {
  animeId: string;
  animeSlug: string;
  animeTitle?: string;
  episode: Episode;
  isWatched?: boolean;
  isActive?: boolean;
  compact?: boolean;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({
  animeSlug,
  animeTitle,
  episode,
  isWatched = false,
  isActive = false,
  compact = false,
}) => {
  if (compact) {
    return (
      <Link
        to={`/watch/${animeSlug}/${episode.slug || episode.episodeNumber}`}
        className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
          isActive
            ? 'bg-brand-600/20 border-brand-500 text-white shadow-glow-red'
            : isWatched
            ? 'bg-dark-surface/60 border-dark-border/60 text-gray-400 hover:border-dark-border hover:bg-dark-hover'
            : 'bg-dark-surface border-dark-border text-gray-200 hover:border-brand-500/50 hover:bg-dark-hover'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-md flex items-center justify-center font-bold text-xs ${
              isActive
                ? 'bg-brand-600 text-white'
                : isWatched
                ? 'bg-dark-card text-emerald-400'
                : 'bg-dark-card text-gray-300'
            }`}
          >
            {isWatched && !isActive ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              episode.episodeNumber
            )}
          </div>
          <div>
            <div className="text-sm font-medium line-clamp-1">
              Episode {episode.episodeNumber}
            </div>
            <div className="text-[11px] text-gray-400 flex items-center gap-2">
              <span>{episode.duration || '24m'}</span>
              <span>•</span>
              <span>{episode.releasedAt}</span>
            </div>
          </div>
        </div>

        <Play
          className={`w-4 h-4 ${
            isActive ? 'text-brand-400 fill-brand-400' : 'text-gray-500'
          }`}
        />
      </Link>
    );
  }

  return (
    <Link
      to={`/watch/${animeSlug}/${episode.slug || episode.episodeNumber}`}
      className={`group flex gap-3 p-2.5 rounded-xl border transition-all ${
        isActive
          ? 'bg-brand-600/15 border-brand-500 text-white'
          : 'bg-dark-surface border-dark-border hover:border-brand-500/40 hover:bg-dark-hover'
      }`}
    >
      <div className="relative w-28 aspect-video rounded-lg overflow-hidden bg-dark-card shrink-0">
        <img
          src={episode.thumbnailUrl || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&auto=format&fit=crop&q=80'}
          alt={episode.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="w-5 h-5 text-white fill-white" />
        </div>
        <span className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.5 rounded text-[10px] text-gray-300 font-mono">
          {episode.duration || '24:00'}
        </span>
      </div>

      <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
        <div>
          {animeTitle && (
            <div className="text-xs text-brand-400 font-medium line-clamp-1 mb-0.5">
              {animeTitle}
            </div>
          )}
          <h4 className="text-sm font-medium text-gray-200 group-hover:text-white line-clamp-1">
            Episode {episode.episodeNumber}: Subtitle Indonesia
          </h4>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1 text-[11px]">
            <Clock className="w-3 h-3 text-gray-500" />
            {episode.releasedAt}
          </span>
          {isWatched && (
            <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Selesai
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};
