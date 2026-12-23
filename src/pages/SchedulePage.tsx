import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Star, Play, Layers } from 'lucide-react';
import { SCHEDULE_DAYS, getScheduleByDay, ScheduleDayGroup } from '../data/scheduleData';
import { ReleaseDay } from '../types/anime';
import { SectionHeader } from '../components/common/SectionHeader';

export const SchedulePage: React.FC = () => {
  const daysOfWeek: ReleaseDay[] = [
    'Minggu',
    'Senin',
    'Selasa',
    'Rabu',
    'Kamis',
    'Jumat',
    'Sabtu',
  ];
  const todayIndex = new Date().getDay();
  const currentDayName = daysOfWeek[todayIndex];

  const [selectedDay, setSelectedDay] = useState<ReleaseDay>(currentDayName);

  const schedules = getScheduleByDay();
  const activeDayGroup = schedules.find((s: ScheduleDayGroup) => s.day === selectedDay);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-500 bg-brand-600/10 px-3 py-1 rounded-full border border-brand-500/30">
            JADWAL UPDATE HARIAN
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">
            Jadwal Rilis Anime Subtitle Indonesia
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Waktu tayang estimasi rilis episode terbaru mengikuti zona Waktu Indonesia Barat (WIB).
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {SCHEDULE_DAYS.map((day: ReleaseDay) => {
            const isToday = day === currentDayName;
            const isSelected = day === selectedDay;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-glow-red scale-105'
                    : 'bg-dark-surface hover:bg-dark-hover text-gray-300 border border-dark-border'
                }`}
              >
                <span>Hari {day}</span>
                {isToday && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 text-[10px] uppercase font-black">
                    Hari Ini
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Day Content */}
        <div className="bg-dark-surface/90 border border-dark-border rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-dark-border">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-500" />
              <h2 className="text-lg font-bold text-white">
                Daftar Anime Rilis Hari {selectedDay}
              </h2>
            </div>
            <span className="text-xs text-gray-400">
              {activeDayGroup?.animes.length || 0} Anime terjadwal
            </span>
          </div>

          {activeDayGroup && activeDayGroup.animes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeDayGroup.animes.map((anime) => (
                <div
                  key={anime.id}
                  className="flex gap-3.5 p-3.5 rounded-xl bg-dark-card border border-dark-border/80 hover:border-brand-500/50 hover:bg-dark-hover transition-all group"
                >
                  <Link
                    to={`/anime/${anime.slug || anime.id}`}
                    className="relative w-20 aspect-[3/4] rounded-lg overflow-hidden shrink-0 bg-dark-surface"
                  >
                    <img
                      src={anime.poster}
                      alt={anime.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-1 left-1 bg-black/80 px-1 py-0.5 rounded text-[10px] font-bold text-amberGold flex items-center">
                      <Star className="w-2.5 h-2.5 fill-amberGold mr-0.5" />
                      {anime.score}
                    </div>
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <Link
                        to={`/anime/${anime.slug || anime.id}`}
                        className="text-sm font-bold text-white group-hover:text-brand-400 line-clamp-1 transition-colors"
                      >
                        {anime.title}
                      </Link>

                      <div className="flex items-center gap-2 mt-1 text-xs">
                        <span className="text-cyan-400 font-semibold">
                          Ep {anime.currentEpisode} Sub Indo
                        </span>
                        <span>•</span>
                        <span className="text-gray-400">{anime.type}</span>
                      </div>

                      <div className="flex items-center gap-1 text-xs text-brand-400 font-medium mt-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Jam {anime.releaseTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-dark-border/40">
                      <div className="flex gap-1 truncate max-w-[120px]">
                        {anime.genres.slice(0, 1).map((g: string) => (
                          <span
                            key={g}
                            className="text-[10px] text-gray-400 bg-dark-surface px-1.5 py-0.5 rounded"
                          >
                            {g}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/watch/${anime.slug || anime.id}/${anime.currentEpisode}`}
                        className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-[11px] font-bold flex items-center gap-1 shadow-glow-red transition-all"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>Nonton</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-gray-400 text-xs">
              Tidak ada anime yang dijadwalkan tayang pada hari {selectedDay}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
