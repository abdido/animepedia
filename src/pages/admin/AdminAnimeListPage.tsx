import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  Search,
  PlusCircle,
  Edit,
  Trash2,
  PlayCircle,
  ExternalLink,
  Layers,
  Star,
  Sparkles,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AnimeFormModal } from '../../components/admin/AnimeFormModal';
import {
  getAllAnime,
  createAnime,
  updateAnime,
  deleteAnime,
} from '../../services/animeService';
import { Anime, AnimeStatus } from '../../types/anime';

export const AdminAnimeListPage: React.FC = () => {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AnimeStatus>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnime, setEditingAnime] = useState<Anime | null>(null);

  const loadData = () => {
    setAnimes(getAllAnime());
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener('animepedia_db_updated', handleUpdate);
    return () => window.removeEventListener('animepedia_db_updated', handleUpdate);
  }, []);

  const filtered = animes.filter((anime) => {
    const matchesSearch =
      anime.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (anime.japaneseTitle &&
        anime.japaneseTitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      anime.studio.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' ? true : anime.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleSaveAnime = (anime: Anime) => {
    if (editingAnime) {
      updateAnime(editingAnime.id, anime);
    } else {
      createAnime(anime);
    }
    loadData();
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Hapus anime "${title}" beserta seluruh episodenya?`)) {
      deleteAnime(id);
      loadData();
    }
  };

  return (
    <AdminLayout
      title="Kelola Katalog Anime"
      subtitle="Manajemen data anime, poster, sinopsis, skor, dan episode tayang"
      actionButton={
        <button
          onClick={() => {
            setEditingAnime(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-2 shadow-glow-red transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Tambah Anime Baru</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-dark-surface border border-dark-border">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Cari judul anime, studio, karakter..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-card text-xs text-gray-200 pl-9 pr-4 py-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-dark-card text-xs text-gray-200 px-3 py-2.5 rounded-xl border border-dark-border"
            >
              <option value="All">Semua Status ({animes.length})</option>
              <option value="Ongoing">Ongoing (Tayang)</option>
              <option value="Completed">Completed (Tamat)</option>
            </select>
          </div>
        </div>

        {/* Anime Table */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-dark-card/60 border-b border-dark-border text-gray-400 font-bold uppercase text-[10px]">
                  <th className="p-4">Poster & Judul</th>
                  <th className="p-4">Tipe & Status</th>
                  <th className="p-4">Episode</th>
                  <th className="p-4">Skor</th>
                  <th className="p-4">Jadwal Rilis</th>
                  <th className="p-4">Studio / Tahun</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border/50 text-gray-300">
                {filtered.map((anime) => (
                  <tr key={anime.id} className="hover:bg-dark-hover/40 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={anime.poster}
                        alt={anime.title}
                        className="w-12 h-16 object-cover rounded-lg shrink-0 bg-dark-card border border-dark-border"
                      />
                      <div className="min-w-0 max-w-xs">
                        <h4 className="font-bold text-white line-clamp-1">{anime.title}</h4>
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          {anime.japaneseTitle || 'Romaji TBA'}
                        </span>
                        <div className="flex gap-1 mt-1">
                          {anime.genres.slice(0, 2).map((g) => (
                            <span
                              key={g}
                              className="text-[9px] text-gray-400 bg-dark-card px-1.5 py-0.5 rounded"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-600/20 text-brand-400 block w-max">
                          {anime.type}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded block w-max ${
                            anime.status === 'Ongoing'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-gray-700 text-gray-300'
                          }`}
                        >
                          {anime.status}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-cyan-400">
                        {anime.episodes?.length || 0}
                      </span>
                      <span className="text-gray-500"> / {anime.totalEpisodes}</span>
                    </td>

                    <td className="p-4 font-bold text-amberGold">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amberGold" />
                        <span>{anime.score}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      {anime.status === 'Ongoing' && anime.releaseDay ? (
                        <div className="text-xs">
                          <span className="text-white font-semibold block">
                            {anime.releaseDay}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {anime.releaseTime}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>

                    <td className="p-4">
                      <span className="text-white font-medium block truncate max-w-[120px]">
                        {anime.studio}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {anime.season} {anime.year}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/admin/anime/${anime.id}/episodes`}
                          className="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500 hover:text-white text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>Episode</span>
                        </Link>

                        <button
                          onClick={() => {
                            setEditingAnime(anime);
                            setIsModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white"
                          title="Edit Anime"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleDelete(anime.id, anime.title)}
                          className="p-1.5 rounded-lg bg-dark-card hover:bg-rose-950/40 text-gray-400 hover:text-rose-400"
                          title="Hapus Anime"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      <AnimeFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAnime}
        initialAnime={editingAnime}
      />
    </AdminLayout>
  );
};
