import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { List, Search, Star, Play } from 'lucide-react';
import { getAnimeAZGroups } from '../services/animeService';
import { Anime } from '../types/anime';

export const AnimeListPage: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const azGroups = getAnimeAZGroups();
  const allLetters = ['ALL', '#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  const filteredGroups = azGroups
    .map((group: { letter: string; list: Anime[] }) => {
      let list = group.list;
      if (searchQuery.trim()) {
        list = list.filter((a: Anime) =>
          a.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      return { letter: group.letter, list };
    })
    .filter((group: { letter: string; list: Anime[] }) => {
      if (selectedLetter !== 'ALL' && group.letter !== selectedLetter) {
        return false;
      }
      return group.list.length > 0;
    });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-500 bg-brand-600/10 px-3 py-1 rounded-full border border-brand-500/30">
            DIREKTORI LENGKAP
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mt-3 mb-2">
            Daftar Anime Sub Indo (A - Z)
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Temukan semua judul anime dari huruf A sampai Z secara terstruktur seperti Otakudesu.
          </p>
        </div>

        {/* Search & Letter Filter Card */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-5 mb-8 shadow-xl space-y-4">
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Cari nama anime dalam daftar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-card text-xs sm:text-sm text-gray-200 placeholder-gray-500 pl-9 pr-4 py-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Alphabet bar */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 pt-2">
            {allLetters.map((l) => {
              const isSelected = selectedLetter === l;
              return (
                <button
                  key={l}
                  onClick={() => setSelectedLetter(l)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-glow-red'
                      : 'bg-dark-card text-gray-400 hover:text-white hover:bg-dark-hover border border-dark-border'
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>
        </div>

        {/* Groups Output */}
        <div className="space-y-8">
          {filteredGroups.length > 0 ? (
            filteredGroups.map((group: { letter: string; list: Anime[] }) => (
              <div
                key={group.letter}
                id={`letter-${group.letter}`}
                className="bg-dark-surface/90 border border-dark-border rounded-2xl p-5 lg:p-6 shadow-xl"
              >
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-dark-border">
                  <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black text-lg flex items-center justify-center shadow-glow-red">
                    {group.letter}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Anime Huruf {group.letter}
                    </h2>
                    <span className="text-xs text-gray-400">
                      {group.list.length} judul anime
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {group.list.map((anime: Anime) => (
                    <Link
                      key={anime.id}
                      to={`/anime/${anime.slug || anime.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-dark-card border border-dark-border hover:border-brand-500/50 hover:bg-dark-hover transition-all group"
                    >
                      <img
                        src={anime.poster}
                        alt={anime.title}
                        className="w-10 h-14 object-cover rounded-md shrink-0 bg-dark-surface"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-200 group-hover:text-brand-400 line-clamp-1 transition-colors">
                          {anime.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-gray-400 mt-1">
                          <span className="text-amberGold flex items-center font-bold">
                            <Star className="w-3 h-3 fill-amberGold mr-0.5" />
                            {anime.score}
                          </span>
                          <span>•</span>
                          <span className="text-cyan-400">{anime.type}</span>
                          <span>•</span>
                          <span>{anime.status}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 text-xs bg-dark-surface rounded-2xl border border-dark-border">
              Tidak ada anime yang cocok dengan filter yang dipilih.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
