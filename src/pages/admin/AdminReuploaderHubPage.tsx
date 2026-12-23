import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Radio,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Film,
  PlayCircle,
  ArrowRight,
  ExternalLink,
  Layers,
  Send,
  Calendar,
  FileText,
  Copy,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  getOngoingAnime,
  autoScheduleNextEpisode,
  bulkScheduleBatchEpisodes,
  fetchSeasonalAiringRadar,
  createAnime,
  calculateNextAiringDateTime,
} from '../../services/animeService';
import { Anime } from '../../types/anime';

export const AdminReuploaderHubPage: React.FC = () => {
  const [ongoingAnimes, setOngoingAnimes] = useState<Anime[]>([]);
  const [seasonalRadar, setSeasonalRadar] = useState<any[]>([]);
  const [isLoadingRadar, setIsLoadingRadar] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Bulk Importer State
  const [selectedAnimeId, setSelectedAnimeId] = useState<string>('');
  const [bulkInputText, setBulkInputText] = useState<string>('');

  const loadData = () => {
    const ongoings = getOngoingAnime();
    setOngoingAnimes(ongoings);
    if (ongoings.length > 0 && !selectedAnimeId) {
      setSelectedAnimeId(ongoings[0].id);
    }
  };

  useEffect(() => {
    loadData();
    loadRadar();

    const handleUpdate = () => loadData();
    window.addEventListener('animepedia_db_updated', handleUpdate);
    return () => window.removeEventListener('animepedia_db_updated', handleUpdate);
  }, []);

  const loadRadar = async () => {
    setIsLoadingRadar(true);
    const data = await fetchSeasonalAiringRadar();
    setSeasonalRadar(data);
    setIsLoadingRadar(false);
  };

  const handleAutoScheduleNext = (animeId: string, animeTitle: string) => {
    const res = autoScheduleNextEpisode(animeId);
    if (res.success) {
      setToast(res.message);
      loadData();
      setTimeout(() => setToast(null), 4000);
    }
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAnimeId || !bulkInputText.trim()) {
      alert('Pilih anime dan masukkan format tautan video episode!');
      return;
    }

    const res = bulkScheduleBatchEpisodes(selectedAnimeId, bulkInputText.trim());
    if (res.success) {
      setToast(res.message);
      setBulkInputText('');
      loadData();
      setTimeout(() => setToast(null), 4000);
    } else {
      alert(res.message);
    }
  };

  const handleImportRadarAnime = (item: any) => {
    const genresExtracted = item.genres ? item.genres.map((g: any) => g.name) : ['Action'];
    const studioName = item.studios && item.studios.length > 0 ? item.studios[0].name : 'Studio Animasi';

    const newAnime: Anime = {
      id: `anime-${item.mal_id || Date.now()}`,
      slug: (item.title || 'anime')
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-') + '-sub-indo',
      title: item.title || item.title_english,
      japaneseTitle: item.title_japanese,
      englishTitle: item.title_english,
      synopsis: item.synopsis || 'Sinopsis belum tersedia.',
      poster: item.images?.jpg?.large_image_url || item.images?.jpg?.image_url,
      banner: item.images?.jpg?.large_image_url,
      trailerYoutubeId: item.trailer?.youtube_id,
      score: item.score || 8.0,
      status: 'Ongoing',
      type: 'TV',
      totalEpisodes: item.episodes || 12,
      currentEpisode: 1,
      duration: item.duration || '24 min per ep',
      releaseDay: 'Sabtu',
      releaseTime: '22:00 WIB',
      season: 'Fall',
      year: item.year || 2024,
      studio: studioName,
      genres: genresExtracted,
      publishStatus: 'published',
      episodes: [],
    };

    createAnime(newAnime);
    // Auto-schedule episode 1
    autoScheduleNextEpisode(newAnime.id);
    setToast(`Anime "${newAnime.title}" berhasil diimpor & dijadwalkan!`);
    loadData();
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <AdminLayout
      title="Pusat Reuploader & Sinkronisasi Jadwal"
      subtitle="Alat otomatisasi bagi reuploader untuk menjadwalkan rilis episode mingguan & import link massal"
      actionButton={
        <Link
          to="/admin/scheduled"
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
        >
          <Clock className="w-4 h-4" />
          <span>Lihat Antrean Terjadwal</span>
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Toast Alert */}
        {toast && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* Workflow Banner for Reuploaders */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-950/40 via-dark-card to-cyan-950/40 border border-brand-500/30 shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-rose-600 text-white flex items-center justify-center shrink-0 shadow-glow-red">
              <Zap className="w-6 h-6" />
            </div>
            <div className="space-y-1 flex-1">
              <h3 className="text-base sm:text-lg font-black text-white">
                Bagaimana Cara Kerja Jadwal Rilis untuk Reuploader?
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Sebagai reuploader, Anda dapat menyiapkan draft episode lebih awal sebelum video tayang di TV Jepang / Fansub. Begitu subtitle atau server video (MP4/HLS/Drive) selesai Anda unggah, Anda cukup klik <b>"Jadwalkan Episode Berikutnya"</b>. Sistem akan otomatis menghitung waktu penayangan minggu berikutnya di jam WIB yang tepat dan membuka episode ke publik secara tepat waktu!
              </p>
            </div>
          </div>
        </div>

        {/* Section 1: 1-Click Auto-Schedule Next Episode */}
        <div className="bg-dark-surface border border-dark-border rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  1-Click Auto-Jadwalkan Episode Berikutnya (+7 Hari)
                </h3>
                <p className="text-xs text-gray-400">
                  Otomatis menghitung tanggal tayang berikutnya berdasarkan hari rilis WIB
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingAnimes.map((anime) => {
              const maxEp =
                anime.episodes && anime.episodes.length > 0
                  ? Math.max(...anime.episodes.map((e) => e.episodeNumber))
                  : 0;
              const nextEp = maxEp + 1;
              const nextDateTime = calculateNextAiringDateTime(
                anime.releaseDay,
                anime.releaseTime
              );

              return (
                <div
                  key={anime.id}
                  className="p-4 rounded-2xl bg-dark-card border border-dark-border hover:border-brand-500/40 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="flex gap-3 items-start">
                    <img
                      src={anime.poster}
                      alt={anime.title}
                      className="w-14 h-20 object-cover rounded-xl shrink-0 bg-dark-surface border border-dark-border"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-white line-clamp-1">
                        {anime.title}
                      </h4>
                      <span className="text-[11px] text-cyan-400 font-semibold block mt-0.5">
                        Terkini: Ep {maxEp} Sub Indo
                      </span>
                      <span className="text-[10px] text-gray-400 block mt-1">
                        Jadwal: Hari {anime.releaseDay || 'Sabtu'} • {anime.releaseTime || '22:00 WIB'}
                      </span>
                      <span className="text-[10px] text-gray-500 block font-mono">
                        Perkiraan: {nextDateTime.replace('T', ' ')}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAutoScheduleNext(anime.id, anime.title)}
                    className="w-full py-2 bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-500 hover:to-rose-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-glow-red transition-all"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Jadwalkan Episode {nextEp}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Bulk Stream URL Importer */}
        <div className="bg-dark-surface border border-dark-border rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5 pb-4 border-b border-dark-border">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Reuploader Bulk Importer (Input Massal Link Episode)
              </h3>
              <p className="text-xs text-gray-400">
                Tempel banyak tautan streaming & download sekaligus untuk dijadwalkan secara otomatis
              </p>
            </div>
          </div>

          <form onSubmit={handleBulkSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">
                  Pilih Judul Anime Tujuan:
                </label>
                <select
                  value={selectedAnimeId}
                  onChange={(e) => setSelectedAnimeId(e.target.value)}
                  className="w-full bg-dark-card text-xs text-white p-3 rounded-xl border border-dark-border focus:border-cyan-500"
                >
                  {ongoingAnimes.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} (Ep saat ini: {a.episodes?.length || 0})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">
                  Format Input Baris (Format: Episode | URL Streaming | URL Download):
                </label>
                <span className="text-[11px] text-gray-400">
                  Gunakan pemisah tanda pipa <code>|</code> untuk tiap kolom
                </span>
              </div>
            </div>

            <div>
              <textarea
                rows={4}
                required
                value={bulkInputText}
                onChange={(e) => setBulkInputText(e.target.value)}
                placeholder={`13 | https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4 | https://drive.google.com/file/d/sample13
14 | https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4 | https://drive.google.com/file/d/sample14`}
                className="w-full bg-dark-card text-xs text-gray-200 font-mono p-3 rounded-xl border border-dark-border focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Proses & Jadwalkan Massal</span>
            </button>
          </form>
        </div>

        {/* Section 3: Live Seasonal Airing Radar */}
        <div className="bg-dark-surface border border-dark-border rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
                <Radio className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Radar Tayang Anime Musim Ini (Live MAL Seasonal Feed)
                </h3>
                <p className="text-xs text-gray-400">
                  Daftar anime yang sedang on-air di Jepang untuk referensi reupload Anda
                </p>
              </div>
            </div>

            <button
              onClick={loadRadar}
              disabled={isLoadingRadar}
              className="text-xs text-brand-400 hover:underline font-bold self-start sm:self-auto"
            >
              {isLoadingRadar ? 'Memuat Radar...' : 'Segarkan Data Radar'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-1">
            {seasonalRadar.map((item: any) => (
              <div
                key={item.mal_id}
                className="p-3.5 bg-dark-card border border-dark-border rounded-2xl flex items-center gap-3 hover:border-brand-500/40 transition-all group"
              >
                <img
                  src={item.images?.jpg?.image_url}
                  alt={item.title}
                  className="w-12 h-16 object-cover rounded-xl shrink-0 bg-dark-surface border border-dark-border"
                />
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs font-bold text-white group-hover:text-brand-400 truncate">
                    {item.title}
                  </h5>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    Skor: ★ {item.score || 'N/A'} • {item.episodes || '?'} Ep
                  </span>
                  <button
                    onClick={() => handleImportRadarAnime(item)}
                    className="mt-2 px-2.5 py-1 bg-brand-600/20 hover:bg-brand-600 text-brand-300 hover:text-white border border-brand-500/30 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all"
                  >
                    <PlusCircle className="w-3 h-3" />
                    <span>Impor & Jadwalkan</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
