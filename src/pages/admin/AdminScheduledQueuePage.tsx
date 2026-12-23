import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Send,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Edit,
  EyeOff,
  Film,
  PlayCircle,
  Sparkles,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  getScheduledQueue,
  publishNow,
  cancelScheduleToDraft,
  rescheduleItem,
  checkAndExecuteScheduledPublishes,
} from '../../services/animeService';
import { ScheduledQueueItem } from '../../types/anime';

export const AdminScheduledQueuePage: React.FC = () => {
  const [queue, setQueue] = useState<ScheduledQueueItem[]>([]);
  const [now, setNow] = useState<number>(Date.now());
  const [toast, setToast] = useState<string | null>(null);

  // Reschedule modal state
  const [rescheduleTarget, setRescheduleTarget] = useState<ScheduledQueueItem | null>(null);
  const [newDateTime, setNewDateTime] = useState('');

  const loadData = () => {
    checkAndExecuteScheduledPublishes();
    setQueue(getScheduledQueue());
  };

  useEffect(() => {
    loadData();

    // Auto-refresh clock and check scheduled queue every second
    const interval = setInterval(() => {
      setNow(Date.now());
      const result = checkAndExecuteScheduledPublishes();
      if (result.publishedCount > 0) {
        setToast(`🎉 ${result.publishedCount} item baru otomatis terpublikasikan!`);
        setQueue(getScheduledQueue());
        setTimeout(() => setToast(null), 4000);
      }
    }, 1000);

    const handleUpdate = () => loadData();
    window.addEventListener('animepedia_db_updated', handleUpdate);

    return () => {
      clearInterval(interval);
      window.removeEventListener('animepedia_db_updated', handleUpdate);
    };
  }, []);

  // Format countdown
  const getCountdown = (targetIso: string) => {
    const diff = new Date(targetIso).getTime() - now;
    if (diff <= 0) return 'Sedang dipublikasikan...';

    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      const remHours = hours % 24;
      return `${days} hari ${remHours} jam lagi`;
    }

    return `${hours.toString().padStart(2, '0')}j : ${minutes
      .toString()
      .padStart(2, '0')}m : ${seconds.toString().padStart(2, '0')}d`;
  };

  const handlePublishImmediately = (item: ScheduledQueueItem) => {
    if (
      window.confirm(
        `Publikasikan "${item.animeTitle} ${
          item.episodeNumber ? `Episode ${item.episodeNumber}` : ''
        }" sekarang ke publik?`
      )
    ) {
      publishNow(item.type, item.animeId, item.episodeId);
      loadData();
      setToast('Item berhasil dipublikasikan langsung!');
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleCancelToDraft = (item: ScheduledQueueItem) => {
    if (window.confirm('Batalkan jadwal dan kembalikan ke status Draf?')) {
      cancelScheduleToDraft(item.type, item.animeId, item.episodeId);
      loadData();
      setToast('Jadwal dibatalkan dan dipindahkan ke Draf.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleOpenReschedule = (item: ScheduledQueueItem) => {
    setRescheduleTarget(item);
    setNewDateTime(item.scheduledPublishAt.slice(0, 16));
  };

  const handleSaveReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget || !newDateTime) return;

    rescheduleItem(
      rescheduleTarget.type,
      rescheduleTarget.animeId,
      newDateTime,
      rescheduleTarget.episodeId
    );
    setRescheduleTarget(null);
    loadData();
    setToast('Waktu penayangan otomatis berhasil diubah!');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AdminLayout
      title="Penjadwalan Rilis Otomatis (Scheduled Posting)"
      subtitle="Kelola antrean penayangan anime & episode yang dijadwalkan rilis di waktu mendatang"
      actionButton={
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Auto-Publisher Engine: Aktif</span>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Toast */}
        {toast && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* Header Summary Box */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-dark-card to-dark-surface border border-cyan-500/30 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  Antrean Rilis Terjadwal ({queue.length} Item)
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Sistem otomatis membuka anime/episode ke publik saat jam yang ditentukan tiba
                </p>
              </div>
            </div>

            <button
              onClick={loadData}
              className="px-4 py-2 rounded-xl bg-dark-surface hover:bg-dark-hover text-gray-300 hover:text-white border border-dark-border text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Cek Jadwal Sekarang</span>
            </button>
          </div>
        </div>

        {/* Scheduled Queue Cards */}
        {queue.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {queue.map((item) => {
              const countdown = getCountdown(item.scheduledPublishAt);
              const dateFormatted = new Date(item.scheduledPublishAt).toLocaleString(
                'id-ID',
                {
                  dateStyle: 'full',
                  timeStyle: 'short',
                }
              );

              return (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-dark-surface border border-dark-border/90 hover:border-cyan-500/50 transition-all shadow-xl flex flex-col justify-between space-y-4 group"
                >
                  <div className="flex gap-4 items-start">
                    <img
                      src={item.poster}
                      alt={item.animeTitle}
                      className="w-16 h-22 object-cover rounded-xl shrink-0 bg-dark-card border border-dark-border group-hover:scale-105 transition-transform"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                            item.type === 'anime'
                              ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30'
                              : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                          }`}
                        >
                          {item.type === 'anime' ? 'Anime Baru' : 'Episode Baru'}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white line-clamp-1">
                        {item.animeTitle}
                      </h4>

                      {item.episodeNumber && (
                        <span className="text-xs text-cyan-400 font-semibold block mt-0.5">
                          Episode {item.episodeNumber} Sub Indo
                        </span>
                      )}

                      <div className="mt-2 space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 text-gray-400">
                          <Calendar className="w-3.5 h-3.5 text-gray-500" />
                          <span>{dateFormatted} WIB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Countdown & Actions */}
                  <div className="pt-3 border-t border-dark-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Countdown Badge */}
                    <div className="flex items-center gap-1.5 bg-black/60 border border-cyan-500/30 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-cyan-400 shadow-inner">
                      <Clock className="w-3.5 h-3.5 animate-pulse" />
                      <span>{countdown}</span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5 justify-end">
                      <button
                        onClick={() => handlePublishImmediately(item)}
                        className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1 shadow-glow-red transition-all"
                        title="Rilis Sekarang"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Rilis Sekarang</span>
                      </button>

                      <button
                        onClick={() => handleOpenReschedule(item)}
                        className="p-2 rounded-lg bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white border border-dark-border"
                        title="Ubah Waktu Rilis"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleCancelToDraft(item)}
                        className="p-2 rounded-lg bg-dark-card hover:bg-rose-950/40 text-gray-400 hover:text-rose-400 border border-dark-border"
                        title="Batalkan (Jadikan Draf)"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center bg-dark-surface rounded-3xl border border-dark-border p-8 space-y-3">
            <Clock className="w-12 h-12 text-gray-600 mx-auto" />
            <h3 className="text-base font-bold text-white">
              Tidak Ada Jadwal Rilis yang Sedang Antre
            </h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Saat menambahkan atau mengedit Anime / Episode, pilih opsi <b>"Jadwalkan Rilis Otomatis"</b> untuk menjadwalkan penayangan di masa depan.
            </p>
            <div className="pt-2">
              <Link
                to="/admin/anime"
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold inline-flex items-center gap-2 shadow-glow-red"
              >
                <span>Buka Katalog Anime</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Reschedule Modal */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div
            className="w-full max-w-md bg-dark-surface border border-dark-border rounded-3xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-dark-border">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Ubah Waktu Penayangan Otomatis</span>
              </h3>
              <button
                onClick={() => setRescheduleTarget(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300">
              Mengatur ulang waktu rilis untuk: <b>{rescheduleTarget.animeTitle}</b>
            </p>

            <form onSubmit={handleSaveReschedule} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">
                  Waktu Tayang Baru (WIB):
                </label>
                <input
                  type="datetime-local"
                  required
                  value={newDateTime}
                  onChange={(e) => setNewDateTime(e.target.value)}
                  className="w-full bg-dark-card text-xs text-white p-3 rounded-xl border border-dark-border focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="px-4 py-2 bg-dark-card text-gray-400 hover:text-white text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-md"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
