import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  PlayCircle,
  TrendingUp,
  Calendar,
  Sparkles,
  PlusCircle,
  HardDriveDownload,
  Users,
  Eye,
  Megaphone,
  CheckCircle2,
  Bookmark,
  MessageSquare,
  Edit,
  Trash2,
  Save,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AnimeFormModal } from '../../components/admin/AnimeFormModal';
import {
  getAllAnime,
  getOngoingAnime,
  getCompletedAnime,
  createAnime,
  updateAnime,
  deleteAnime,
  getAnnouncementText,
  saveAnnouncementText,
} from '../../services/animeService';
import { Anime } from '../../types/anime';

export const AdminDashboardPage: React.FC = () => {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [isAnimeModalOpen, setIsAnimeModalOpen] = useState(false);
  const [editingAnime, setEditingAnime] = useState<Anime | null>(null);

  // Announcement ticker state
  const [tickerText, setTickerText] = useState('');
  const [isSavingTicker, setIsSavingTicker] = useState(false);
  const [tickerToast, setTickerToast] = useState(false);

  const loadData = () => {
    const list = getAllAnime();
    setAnimes(list);
    setTickerText(getAnnouncementText());
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener('animepedia_db_updated', handleUpdate);
    return () => window.removeEventListener('animepedia_db_updated', handleUpdate);
  }, []);

  const totalEpisodes = animes.reduce(
    (acc, cur) => acc + (cur.episodes?.length || 0),
    0
  );
  const ongoingCount = animes.filter((a) => a.status === 'Ongoing').length;
  const completedCount = animes.filter((a) => a.status === 'Completed').length;

  const handleSaveAnime = (anime: Anime) => {
    if (editingAnime) {
      updateAnime(editingAnime.id, anime);
    } else {
      createAnime(anime);
    }
    loadData();
  };

  const handleDeleteAnime = (id: string, title: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus anime "${title}"?`)) {
      deleteAnime(id);
      loadData();
    }
  };

  const handleSaveTicker = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingTicker(true);
    saveAnnouncementText(tickerText);
    setTimeout(() => {
      setIsSavingTicker(false);
      setTickerToast(true);
      setTimeout(() => setTickerToast(false), 3000);
    }, 400);
  };

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Selamat datang di Studio Manajemen Konten & Streaming AnimePedia"
      actionButton={
        <button
          onClick={() => {
            setEditingAnime(null);
            setIsAnimeModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-2 shadow-glow-red transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Tambah Anime Baru</span>
        </button>
      }
    >
      <div className="space-y-8">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Anime */}
          <div className="p-5 rounded-2xl bg-dark-surface border border-dark-border flex items-center justify-between shadow-lg">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Total Judul Anime
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {animes.length}
              </h3>
              <span className="text-[11px] text-brand-400 font-semibold mt-1 block">
                Katalog aktif
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
              <Film className="w-6 h-6" />
            </div>
          </div>

          {/* Total Episode */}
          <div className="p-5 rounded-2xl bg-dark-surface border border-dark-border flex items-center justify-between shadow-lg">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Total Episode
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {totalEpisodes}
              </h3>
              <span className="text-[11px] text-cyan-400 font-semibold mt-1 block">
                Tersedia streaming
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <PlayCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Ongoing Series */}
          <div className="p-5 rounded-2xl bg-dark-surface border border-dark-border flex items-center justify-between shadow-lg">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Anime Ongoing
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {ongoingCount}
              </h3>
              <span className="text-[11px] text-emerald-400 font-semibold mt-1 block">
                Update terjadwal
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          {/* Complete Series */}
          <div className="p-5 rounded-2xl bg-dark-surface border border-dark-border flex items-center justify-between shadow-lg">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Anime Tamat
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {completedCount}
              </h3>
              <span className="text-[11px] text-amber-400 font-semibold mt-1 block">
                Batch download
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Running Ticker / Announcement Editor Box */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-dark-border">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-brand-500" />
              <h3 className="text-sm font-bold text-white">
                Kelola Teks Pengumuman Berjalan (Top Ticker Marquee)
              </h3>
            </div>
            {tickerToast && (
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md">
                ✓ Teks berhasil diperbarui!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveTicker} className="flex gap-2">
            <input
              type="text"
              value={tickerText}
              onChange={(e) => setTickerText(e.target.value)}
              placeholder="Ketik teks pengumuman yang ingin ditampilkan di bar atas website..."
              className="flex-1 bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              disabled={isSavingTicker}
              className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-glow-red transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan Teks</span>
            </button>
          </form>
        </div>

        {/* Quick Shortcut Hub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/anime"
            className="p-5 rounded-2xl bg-dark-surface border border-dark-border hover:border-brand-500/50 transition-all group shadow-md"
          >
            <Film className="w-7 h-7 text-brand-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-base font-bold text-white group-hover:text-brand-400 transition-colors">
              Kelola Katalog Anime
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              Edit judul, skor, sinopsis, genre, poster, dan hapus anime.
            </p>
          </Link>

          <Link
            to="/admin/jadwal"
            className="p-5 rounded-2xl bg-dark-surface border border-dark-border hover:border-cyan-500/50 transition-all group shadow-md"
          >
            <Calendar className="w-7 h-7 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
              Jadwal Rilis Anime
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              Atur hari tayang (Senin - Minggu) dan waktu rilis jam WIB.
            </p>
          </Link>

          <Link
            to="/admin/backup"
            className="p-5 rounded-2xl bg-dark-surface border border-dark-border hover:border-emerald-500/50 transition-all group shadow-md"
          >
            <HardDriveDownload className="w-7 h-7 text-emerald-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
              Backup & Restore Database
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              Export database JSON, import data cadangan, atau reset default.
            </p>
          </Link>
        </div>

        {/* Recent Anime Table */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-dark-border">
            <div>
              <h3 className="text-base font-bold text-white">Daftar Anime Terbaru</h3>
              <p className="text-xs text-gray-400">Total {animes.length} anime terdaftar</p>
            </div>
            <Link
              to="/admin/anime"
              className="text-xs font-bold text-brand-400 hover:underline"
            >
              Lihat Semua Anime
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-dark-border text-gray-400 font-bold uppercase text-[10px]">
                  <th className="pb-3">Anime</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Total Ep</th>
                  <th className="pb-3">Skor</th>
                  <th className="pb-3">Studio</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border/40 text-gray-300">
                {animes.slice(0, 7).map((anime) => (
                  <tr key={anime.id} className="hover:bg-dark-hover/50 transition-colors">
                    <td className="py-3 flex items-center gap-3">
                      <img
                        src={anime.poster}
                        alt={anime.title}
                        className="w-10 h-14 object-cover rounded-lg shrink-0 bg-dark-card border border-dark-border"
                      />
                      <div className="min-w-0 max-w-xs">
                        <h4 className="font-bold text-white truncate">{anime.title}</h4>
                        <span className="text-[10px] text-gray-500">
                          {anime.genres.slice(0, 2).join(', ')}
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          anime.status === 'Ongoing'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-brand-600/20 text-brand-400'
                        }`}
                      >
                        {anime.status}
                      </span>
                    </td>
                    <td className="py-3 font-semibold">
                      {anime.episodes?.length || 0} / {anime.totalEpisodes}
                    </td>
                    <td className="py-3 text-amberGold font-bold">★ {anime.score}</td>
                    <td className="py-3">{anime.studio}</td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/anime/${anime.id}/episodes`}
                          className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-white text-[11px] font-bold transition-all"
                        >
                          Kelola Episode
                        </Link>
                        <button
                          onClick={() => {
                            setEditingAnime(anime);
                            setIsAnimeModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white"
                          title="Edit Anime"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteAnime(anime.id, anime.title)}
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

      {/* Anime Form Modal */}
      <AnimeFormModal
        isOpen={isAnimeModalOpen}
        onClose={() => setIsAnimeModalOpen(false)}
        onSave={handleSaveAnime}
        initialAnime={editingAnime}
      />
    </AdminLayout>
  );
};
