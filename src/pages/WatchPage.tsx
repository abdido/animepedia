import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Bookmark,
  Share2,
  List,
  Layers,
  Calendar,
  Clock,
  ArrowLeft,
  ChevronRight,
  Eye,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  getAnimeById,
  getEpisodeById,
  getRelatedAnime,
} from '../services/animeService';
import { getHistoryForEpisode } from '../services/storageService';
import { VideoServer, Anime, Episode } from '../types/anime';
import { useApp } from '../context/AppContext';
import { CustomVideoPlayer } from '../components/watch/CustomVideoPlayer';
import { ServerSelector } from '../components/watch/ServerSelector';
import { EpisodeNavigation } from '../components/watch/EpisodeNavigation';
import { DownloadBox } from '../components/watch/DownloadBox';
import { EpisodeListDrawer } from '../components/watch/EpisodeListDrawer';
import { CommentSection } from '../components/watch/CommentSection';
import { AnimeCard } from '../components/common/AnimeCard';

export const WatchPage: React.FC = () => {
  const { animeSlug, episodeSlug } = useParams<{
    animeSlug: string;
    episodeSlug: string;
  }>();
  const navigate = useNavigate();
  const { isLightsOff, isTheaterMode, toggleAnimeBookmark, isBookmarked } = useApp();

  const [selectedServer, setSelectedServer] = useState<VideoServer | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const animeAndEpisode = animeSlug
    ? getEpisodeById(animeSlug, episodeSlug || '1')
    : null;

  useEffect(() => {
    // Scroll to top on episode change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (animeAndEpisode?.episode?.servers?.length) {
      setSelectedServer(animeAndEpisode.episode.servers[0]);
    }
  }, [animeSlug, episodeSlug]);

  if (!animeAndEpisode) {
    return (
      <div className="min-h-screen pt-28 pb-16 flex items-center justify-center text-center px-4">
        <div className="max-w-md bg-dark-surface p-8 rounded-2xl border border-dark-border shadow-2xl">
          <Film className="w-12 h-12 text-brand-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Episode Tidak Ditemukan</h2>
          <p className="text-xs text-gray-400 mb-6">
            Episode yang Anda cari mungkin belum dirilis atau tautan tidak valid.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-red transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    );
  }

  const { anime, episode } = animeAndEpisode;
  const relatedAnimes = getRelatedAnime(anime.id, 6);
  const bookmarked = isBookmarked(anime.id);

  // Check if we have past progress to resume
  const pastHistory = getHistoryForEpisode(anime.id, episode.id);
  const initialResumeTime = pastHistory ? pastHistory.progressSeconds : 0;

  // Handle auto-next episode
  const handleEpisodeEnded = () => {
    const currentIndex = anime.episodes.findIndex((ep: Episode) => ep.id === episode.id);
    if (currentIndex >= 0 && currentIndex < anime.episodes.length - 1) {
      const nextEp = anime.episodes[currentIndex + 1];
      navigate(`/watch/${anime.slug || anime.id}/${nextEp.slug || nextEp.episodeNumber}`);
    }
  };

  return (
    <div
      className={`min-h-screen pt-20 pb-16 transition-colors duration-500 ${
        isLightsOff ? 'bg-black text-gray-400' : 'bg-dark-bg text-dark-text'
      }`}
    >
      {/* Lights off background overlay */}
      {isLightsOff && (
        <div className="fixed inset-0 bg-black/90 z-20 pointer-events-none transition-opacity" />
      )}

      <div
        className={`mx-auto px-4 sm:px-6 lg:px-8 transition-all ${
          isTheaterMode ? 'max-w-full' : 'max-w-7xl'
        }`}
      >
        {/* Breadcrumb Nav */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-4 overflow-x-auto whitespace-nowrap scrollbar-none">
          <Link to="/" className="hover:text-brand-400 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/anime/${anime.slug || anime.id}`}
            className="hover:text-brand-400 transition-colors truncate max-w-xs"
          >
            {anime.title}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white font-semibold">
            Episode {episode.episodeNumber}
          </span>
        </div>

        {/* Video Player Section */}
        <div className="relative z-30 mb-4">
          {selectedServer && (
            <CustomVideoPlayer
              server={selectedServer}
              animeTitle={anime.title}
              episodeNumber={episode.episodeNumber}
              animeId={anime.id}
              animePoster={anime.poster}
              episodeId={episode.id}
              episodeTitle={episode.title}
              totalEpisodes={anime.totalEpisodes}
              onEnded={handleEpisodeEnded}
              initialTime={initialResumeTime}
            />
          )}
        </div>

        {/* Episode Navigation Bar */}
        <div className="relative z-30 mb-4">
          <EpisodeNavigation
            anime={anime}
            currentEpisode={episode}
            onOpenEpisodeDrawer={() => setIsDrawerOpen(true)}
          />
        </div>

        {/* Server Selector */}
        {selectedServer && episode.servers.length > 1 && (
          <div className="relative z-30">
            <ServerSelector
              servers={episode.servers}
              selectedServer={selectedServer}
              onSelectServer={(srv: VideoServer) => setSelectedServer(srv)}
            />
          </div>
        )}

        {/* Anime Title & Synopsis Info Block */}
        <div className="bg-dark-surface/90 border border-dark-border rounded-2xl p-5 lg:p-6 shadow-xl my-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-dark-border">
            <div>
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug">
                Nonton {anime.title} Episode {episode.episodeNumber} Sub Indo
              </h1>
              <p className="text-xs text-gray-400 mt-1">
                Dirilis pada {episode.releasedAt} • Durasi {episode.duration || '24m'} • Resolusi Full HD
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleAnimeBookmark(anime)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  bookmarked
                    ? 'bg-brand-600 text-white border-brand-500 shadow-glow-red'
                    : 'bg-dark-card text-gray-300 hover:text-white border-dark-border hover:bg-dark-hover'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-white' : ''}`} />
                <span>{bookmarked ? 'Tersimpan' : 'Bookmark Anime'}</span>
              </button>

              <Link
                to={`/anime/${anime.slug || anime.id}`}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-dark-card text-gray-300 hover:text-white border border-dark-border hover:bg-dark-hover transition-all"
              >
                Detail Anime
              </Link>
            </div>
          </div>

          <div className="mt-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
            <p>{anime.synopsis}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-dark-border/60">
            {anime.genres.map((g: string) => (
              <Link
                key={g}
                to={`/browse?genre=${g.toLowerCase()}`}
                className="text-[11px] text-gray-300 bg-dark-card hover:bg-brand-600/30 hover:text-brand-400 px-2.5 py-1 rounded-md border border-dark-border transition-colors"
              >
                {g}
              </Link>
            ))}
          </div>
        </div>

        {/* Download Box */}
        <DownloadBox
          episodeTitle={`${anime.title} Episode ${episode.episodeNumber}`}
          downloads={episode.downloads}
        />

        {/* Comment Section */}
        <CommentSection
          animeId={anime.id}
          episodeId={episode.id}
          animeTitle={anime.title}
        />

        {/* Related Anime Recommendations */}
        <div className="my-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-brand-500" />
            <h3 className="text-base font-bold text-white">Rekomendasi Anime Serupa</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {relatedAnimes.map((relAnime: Anime) => (
              <AnimeCard key={relAnime.id} anime={relAnime} />
            ))}
          </div>
        </div>
      </div>

      {/* Episode List Drawer Modal */}
      <EpisodeListDrawer
        anime={anime}
        currentEpisodeId={episode.id}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};
