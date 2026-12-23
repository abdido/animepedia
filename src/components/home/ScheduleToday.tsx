import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, Play, Sparkles } from 'lucide-react';
import { SCHEDULE_DAYS, getScheduleByDay } from '../../data/scheduleData';
import { ReleaseDay } from '../../types/anime';

export const ScheduleToday: React.FC = () => {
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
  const [currentTimeWIB, setCurrentTimeWIB] = useState('');

  // Live WIB clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setCurrentTimeWIB(now.toLocaleTimeString('id-ID', options) + ' WIB');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const schedules = getScheduleByDay();
  const activeDayGroup = schedules.find((s) => s.day === selectedDay);

  return (
    <div className="bg-gradient-to-b from-dark-surface/90 to-dark-card/90 border border-white/10 rounded-3xl p-6 lg:p-7 shadow-2xl mb-14 backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-rose-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.6)]">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white tracking-wide">
              Jadwal Rilis Anime Sub Indo
            </h3>
            <p className="text-xs text-gray-400">
              Update rilis episode terjadwal setiap hari
            </p>
          </div>
        </div>

        {/* Live Clock Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-black/60 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-cyan-400">
            <Clock className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>{currentTimeWIB || 'Loading...'}</span>
          </div>

          <Link
            to="/jadwal"
            className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1 bg-brand-600/10 hover:bg-brand-600/20 px-3 py-1.5 rounded-xl border border-brand-500/30 transition-all"
          >
            <span>Semua Jadwal</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Day Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 scrollbar-none">
        {SCHEDULE_DAYS.map((day) => {
          const isToday = day === currentDayName;
          const isSelected = day === selectedDay;

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-brand-600 to-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)] scale-105'
                  : 'bg-dark-card text-gray-400 hover:text-white hover:bg-dark-hover border border-white/5'
              }`}
            >
              <span>{day}</span>
              {isToday && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Anime Items Grid */}
      {activeDayGroup && activeDayGroup.animes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {activeDayGroup.animes.map((anime) => (
            <Link
              key={anime.id}
              to={`/anime/${anime.slug || anime.id}`}
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-500/50 hover:bg-white/[0.08] transition-all duration-300 group shadow-md"
            >
              <img
                src={anime.poster}
                alt={anime.title}
                className="w-14 h-18 object-cover rounded-xl shrink-0 bg-dark-surface border border-white/10 group-hover:scale-105 transition-transform"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-100 group-hover:text-brand-400 line-clamp-1 transition-colors">
                  {anime.title}
                </h4>
                <div className="text-[11px] text-cyan-300 font-bold mt-1">
                  Episode {anime.currentEpisode} Sub Indo
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-brand-400 font-semibold mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Jam {anime.releaseTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-10 text-center text-xs text-gray-400 bg-dark-card/40 rounded-2xl border border-dashed border-white/10">
          Tidak ada jadwal tayang anime baru untuk hari {selectedDay}.
        </div>
      )}
    </div>
  );
};
