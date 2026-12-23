import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Star, Trash2, Play, ArrowRight, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAnimeById } from '../services/animeService';
import { BookmarkItem } from '../types/anime';

export const BookmarkPage: React.FC = () => {
  const { bookmarks, toggleAnimeBookmark } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredBookmarks = bookmarks.filter((b: BookmarkItem) => {
    if (filterCategory === 'all') return true;
    return b.category === filterCategory;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-brand-500 font-bold text-xs uppercase tracking-widest mb-1">
              <Bookmark className="w-4 h-4" />
              <span>KOLEKSI PRIBADI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Bookmark & Watchlist Saya
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Daftar anime yang Anda simpan untuk ditonton nanti.
            </p>
          </div>

          <span className="text-xs text-brand-400 font-semibold bg-brand-600/10 border border-brand-500/30 px-3 py-1.5 rounded-xl self-start sm:self-auto">
            {bookmarks.length} Anime Tersimpan
          </span>
        </div>

        {/* Bookmark Grid */}
        {filteredBookmarks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
            {filteredBookmarks.map((item: BookmarkItem) => {
              const fullAnime = getAnimeById(item.animeId);

              return (
                <div
                  key={item.animeId}
                  className="group relative flex flex-col bg-dark-surface border border-dark-border rounded-xl overflow-hidden card-hover-effect"
                >
                  <Link
                    to={`/anime/${item.animeId}`}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-dark-card block"
                  >
                    <img
                      src={item.animePoster}
                      alt={item.animeTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Score */}
                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-dark-bg/85 backdrop-blur-md border border-dark-border text-amberGold px-2 py-0.5 rounded-md text-xs font-bold shadow-md">
                      <Star className="w-3 h-3 fill-amberGold" />
                      <span>{item.animeScore}</span>
                    </div>

                    {/* Remove Action Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (fullAnime) {
                          toggleAnimeBookmark(fullAnime);
                        }
                      }}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-dark-bg/80 hover:bg-rose-600 text-gray-300 hover:text-white border border-dark-border transition-colors z-10"
                      title="Hapus dari Bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-glow-red">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute bottom-2 left-2 z-10">
                      <span className="bg-dark-bg/90 backdrop-blur-md text-cyan-400 border border-cyan-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                        {item.totalEpisodes} Episode
                      </span>
                    </div>
                  </Link>

                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <Link
                        to={`/anime/${item.animeId}`}
                        className="text-xs sm:text-sm font-semibold text-gray-100 line-clamp-2 hover:text-brand-400 transition-colors"
                      >
                        {item.animeTitle}
                      </Link>

                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {item.genres.slice(0, 2).map((g: string) => (
                          <span
                            key={g}
                            className="text-[10px] text-gray-400 bg-dark-card px-1.5 py-0.5 rounded"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-dark-border/60 flex items-center justify-between text-[11px]">
                      <span
                        className={`font-semibold ${
                          item.animeStatus === 'Ongoing'
                            ? 'text-emerald-400'
                            : 'text-gray-400'
                        }`}
                      >
                        {item.animeStatus}
                      </span>

                      <Link
                        to={`/watch/${item.animeId}/1`}
                        className="text-brand-400 font-bold hover:underline"
                      >
                        Nonton
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center bg-dark-surface rounded-2xl border border-dark-border p-8">
            <Bookmark className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">
              Belum Ada Anime di Bookmark
            </h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
              Klik ikon Bookmark pada anime favorit Anda untuk menyimpannya ke daftar tontonan.
            </p>
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-red transition-all"
            >
              <span>Jelajahi Katalog Anime</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
