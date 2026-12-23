import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Save, Film, Check, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { getAllAnime, updateAnime } from '../../services/animeService';
import { Anime, ReleaseDay } from '../../types/anime';
import { SCHEDULE_DAYS } from '../../data/scheduleData';

export const AdminSchedulePage: React.FC = () => {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const loadData = () => {
    setAnimes(getAllAnime());
  };

  useEffect(() => {
    loadData();
  }, []);

  const ongoingAnimes = animes.filter((a) => a.status === 'Ongoing');

  const handleUpdateSchedule = (
    animeId: string,
    releaseDay: ReleaseDay,
    releaseTime: string
  ) => {
    updateAnime(animeId, { releaseDay, releaseTime });
    loadData();
    setToast('Jadwal tayang berhasil diperbarui!');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AdminLayout
      title="Kelola Jadwal Rilis Anime"
      subtitle="Atur hari tayang mingguan dan jam rilis (WIB) untuk anime Ongoing"
    >
      <div className="space-y-6">
        {toast && (
          <div className="p-3.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-500" />
              <h3 className="text-base font-bold text-white">
                Daftar Anime Ongoing ({ongoingAnimes.length})
              </h3>
            </div>
            <span className="text-xs text-gray-400">
              Perubahan otomatis langsung tersinkron ke halaman jadwal
            </span>
          </div>

          <div className="space-y-3">
            {ongoingAnimes.map((anime) => (
              <div
                key={anime.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-dark-card border border-dark-border/80"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <img
                    src={anime.poster}
                    alt={anime.title}
                    className="w-12 h-16 object-cover rounded-lg shrink-0 bg-dark-surface border border-dark-border"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">
                      {anime.title}
                    </h4>
                    <span className="text-xs text-cyan-400 font-semibold block mt-0.5">
                      Ep {anime.currentEpisode || anime.episodes.length} Sub Indo
                    </span>
                    <span className="text-[10px] text-gray-500">{anime.studio}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1">
                      Hari Tayang
                    </label>
                    <select
                      value={anime.releaseDay || 'Sabtu'}
                      onChange={(e) =>
                        handleUpdateSchedule(
                          anime.id,
                          e.target.value as ReleaseDay,
                          anime.releaseTime || '22:00 WIB'
                        )
                      }
                      className="bg-dark-surface text-xs text-gray-200 p-2 rounded-lg border border-dark-border"
                    >
                      {SCHEDULE_DAYS.map((day) => (
                        <option key={day} value={day}>
                          Hari {day}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase mb-1">
                      Jam Rilis (WIB)
                    </label>
                    <input
                      type="text"
                      defaultValue={anime.releaseTime || '22:00 WIB'}
                      onBlur={(e) =>
                        handleUpdateSchedule(
                          anime.id,
                          anime.releaseDay || 'Sabtu',
                          e.target.value
                        )
                      }
                      placeholder="22:00 WIB"
                      className="w-28 bg-dark-surface text-xs text-gray-200 p-2 rounded-lg border border-dark-border"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
