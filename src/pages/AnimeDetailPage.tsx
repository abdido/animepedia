import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Film,
  ArrowLeft,
  Play,
  Package,
  Users,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { getAnimeById, getRelatedAnime } from '../services/animeService';
import { AnimeHero } from '../components/detail/AnimeHero';
import { EpisodeGrid } from '../components/detail/EpisodeGrid';
import { BatchDownloadSection } from '../components/detail/BatchDownload';
import { CharacterList } from '../components/detail/CharacterList';
import { CommentSection } from '../components/watch/CommentSection';
import { AnimeCard } from '../components/common/AnimeCard';
import { Anime } from '../types/anime';

export const AnimeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState<'episodes' | 'batch' | 'characters' | 'comments'>('episodes');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!slug) return null;

  const anime = getAnimeById(slug);

  if (!anime) {
    return (
      <div className="min-h-screen pt-28 pb-16 flex items-center justify-center text-center px-4">
        <div className="max-w-md bg-dark-surface p-8 rounded-2xl border border-dark-border shadow-2xl">
          <Film className="w-12 h-12 text-brand-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Anime Tidak Ditemukan</h2>
          <p className="text-xs text-gray-400 mb-6">
            Anime yang Anda cari tidak tersedia dalam katalog kami.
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

  const relatedAnimes = getRelatedAnime(anime.id, 6);

  const tabs = [
    { id: 'episodes' as const, label: 'Daftar Episode', icon: Play, count: anime.episodes.length },
    { id: 'batch' as const, label: 'Batch Download', icon: Package, count: anime.batchDownloads?.length },
    { id: 'characters' as const, label: 'Karakter & Seiyuu', icon: Users, count: anime.characters?.length },
    { id: 'comments' as const, label: 'Ulasan & Diskusi', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <AnimeHero anime={anime} />

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-dark-border scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-glow-red'
                    : 'bg-dark-surface hover:bg-dark-hover text-gray-300 border border-dark-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] ${
                      isActive ? 'bg-black/30 text-white' : 'bg-dark-card text-gray-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        {activeTab === 'episodes' && <EpisodeGrid anime={anime} />}

        {activeTab === 'batch' && (
          <BatchDownloadSection
            animeTitle={anime.title}
            batchDownloads={anime.batchDownloads}
          />
        )}

        {activeTab === 'characters' && (
          <CharacterList characters={anime.characters} />
        )}

        {activeTab === 'comments' && (
          <CommentSection animeId={anime.id} animeTitle={anime.title} />
        )}

        {/* Recommendations Section */}
        <div className="mt-14">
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
    </div>
  );
};
