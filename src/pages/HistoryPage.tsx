import React from 'react';
import { Link } from 'react-router-dom';
import { History, Play, Trash2, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WatchHistoryItem } from '../types/anime';

export const HistoryPage: React.FC = () => {
  const { history, removeHistory, clearHistory } = useApp();

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds <= 0) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const formatTimestamp = (ts: number) => {
    const diff = Date.now() - ts;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit lalu`;
    if (hours < 24) return `${hours} jam lalu`;
    return `${days} hari lalu`;
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest mb-1">
              <History className="w-4 h-4" />
              <span>RIWAYAT TONTONAN</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Riwayat Nonton Terakhir
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Daftar anime dan episode yang pernah Anda tonton secara otomatis tersimpan di sini.
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-dark-card hover:bg-rose-950/40 text-gray-400 hover:text-rose-400 border border-dark-border hover:border-rose-500/40 text-xs font-semibold transition-all self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus Semua Riwayat</span>
            </button>
          )}
        </div>

        {/* History List */}
        {history.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item: WatchHistoryItem) => {
              const percent = Math.min(
                100,
                Math.round((item.progressSeconds / (item.durationSeconds || 1440)) * 100)
              );
              const isFinished = percent >= 90;

              return (
                <div
                  key={`${item.animeId}-${item.episodeId}`}
                  className="flex gap-3.5 p-3.5 rounded-2xl bg-dark-surface border border-dark-border hover:border-brand-500/50 transition-all group"
                >
                  <Link
                    to={`/watch/${item.animeId}/${item.episodeId}`}
                    className="relative w-24 aspect-[3/4] rounded-xl overflow-hidden shrink-0 bg-dark-card"
                  >
                    <img
                      src={item.animePoster}
                      alt={item.animeTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-6 h-6 text-white fill-white" />
                    </div>
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-brand-500" />
                          {formatTimestamp(item.watchedAt)}
                        </span>
                        <button
                          onClick={() => removeHistory(item.animeId)}
                          className="text-gray-500 hover:text-rose-400 p-1 transition-colors"
                          title="Hapus dari riwayat"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <Link
                        to={`/anime/${item.animeId}`}
                        className="text-sm font-bold text-white group-hover:text-brand-400 line-clamp-1 transition-colors"
                      >
                        {item.animeTitle}
                      </Link>

                      <div className="text-xs text-cyan-400 font-semibold mt-0.5">
                        Episode {item.episodeNumber}
                      </div>

                      {/* Progress bar */}
                      <div className="mt-2.5 space-y-1">
                        <div className="w-full h-1.5 bg-dark-card rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isFinished ? 'bg-emerald-500' : 'bg-brand-600'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-gray-400">
                          <span>
                            {formatTime(item.progressSeconds)} / {formatTime(item.durationSeconds)}
                          </span>
                          <span>{percent}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-dark-border/40 flex items-center justify-end">
                      <Link
                        to={`/watch/${item.animeId}/${item.episodeId}`}
                        className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-glow-red transition-all"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>{isFinished ? 'Tonton Ulang' : 'Lanjutkan'}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center bg-dark-surface rounded-2xl border border-dark-border p-8">
            <History className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">
              Belum Ada Riwayat Tontonan
            </h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
              Anime yang Anda tonton akan otomatis muncul di sini agar Anda bisa melanjutkan nonton kapan saja.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-red transition-all"
            >
              <span>Mulai Nonton Anime</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
