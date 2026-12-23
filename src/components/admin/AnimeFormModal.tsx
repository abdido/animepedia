import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Sparkles,
  Plus,
  Save,
  Image,
  Film,
  Star,
  AlertCircle,
  Clock,
  Calendar,
  Send,
  EyeOff,
} from 'lucide-react';
import {
  Anime,
  AnimeStatus,
  AnimeType,
  AnimeSeason,
  ReleaseDay,
  PublishStatus,
} from '../../types/anime';
import { GENRE_LIST } from '../../data/genres';
import { searchAndFetchMALAnime } from '../../services/animeService';

interface AnimeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (anime: Anime) => void;
  initialAnime?: Anime | null;
}

export const AnimeFormModal: React.FC<AnimeFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialAnime,
}) => {
  const [formData, setFormData] = useState<Partial<Anime>>({
    title: '',
    japaneseTitle: '',
    englishTitle: '',
    slug: '',
    synopsis: '',
    poster: '',
    banner: '',
    trailerYoutubeId: '',
    score: 8.5,
    status: 'Ongoing',
    type: 'TV',
    totalEpisodes: 12,
    currentEpisode: 1,
    duration: '24 min per ep',
    releaseDay: 'Sabtu',
    releaseTime: '22:00 WIB',
    season: 'Fall',
    year: 2024,
    studio: '',
    genres: ['Action', 'Fantasy'],
    episodes: [],
    featured: false,
    publishStatus: 'published',
    scheduledPublishAt: '',
  });

  // MAL Auto-Search states
  const [malQuery, setMalQuery] = useState('');
  const [malResults, setMalResults] = useState<any[]>([]);
  const [isSearchingMAL, setIsSearchingMAL] = useState(false);
  const [showMalDropdown, setShowMalDropdown] = useState(false);

  // Default scheduled time helper (e.g. tomorrow at 20:00)
  const getDefaultScheduledTime = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(20, 0, 0, 0);
    return tomorrow.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  };

  useEffect(() => {
    if (initialAnime) {
      setFormData({
        ...initialAnime,
        publishStatus: initialAnime.publishStatus || 'published',
        scheduledPublishAt:
          initialAnime.scheduledPublishAt || getDefaultScheduledTime(),
      });
    } else {
      setFormData({
        title: '',
        japaneseTitle: '',
        englishTitle: '',
        slug: '',
        synopsis: '',
        poster: '',
        banner: '',
        trailerYoutubeId: '',
        score: 8.5,
        status: 'Ongoing',
        type: 'TV',
        totalEpisodes: 12,
        currentEpisode: 1,
        duration: '24 min per ep',
        releaseDay: 'Sabtu',
        releaseTime: '22:00 WIB',
        season: 'Fall',
        year: 2024,
        studio: '',
        genres: ['Action', 'Fantasy'],
        episodes: [],
        featured: false,
        publishStatus: 'published',
        scheduledPublishAt: getDefaultScheduledTime(),
      });
    }
  }, [initialAnime, isOpen]);

  if (!isOpen) return null;

  const handleMALSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!malQuery.trim()) return;

    setIsSearchingMAL(true);
    const results = await searchAndFetchMALAnime(malQuery.trim());
    setMalResults(results);
    setIsSearchingMAL(false);
    setShowMalDropdown(true);
  };

  const handleSelectMALAnime = (item: any) => {
    const genresExtracted = item.genres
      ? item.genres.map((g: any) => g.name)
      : ['Action'];
    const studioName =
      item.studios && item.studios.length > 0
        ? item.studios[0].name
        : 'Unknown Studio';

    setFormData((prev) => ({
      ...prev,
      title: item.title || item.title_english || prev.title,
      japaneseTitle: item.title_japanese || prev.japaneseTitle,
      englishTitle: item.title_english || prev.englishTitle,
      score: item.score || 8.0,
      totalEpisodes: item.episodes || 12,
      duration: item.duration || '24 min per ep',
      status: item.status === 'Currently Airing' ? 'Ongoing' : 'Completed',
      type: (item.type as AnimeType) || 'TV',
      season: (item.season
        ? item.season.charAt(0).toUpperCase() + item.season.slice(1)
        : 'Fall') as AnimeSeason,
      year: item.year || new Date().getFullYear(),
      studio: studioName,
      poster:
        item.images?.jpg?.large_image_url ||
        item.images?.jpg?.image_url ||
        prev.poster,
      banner: item.images?.jpg?.large_image_url || prev.banner,
      trailerYoutubeId: item.trailer?.youtube_id || prev.trailerYoutubeId,
      synopsis: item.synopsis || prev.synopsis,
      genres: genresExtracted,
    }));

    setShowMalDropdown(false);
  };

  const handleGenreToggle = (genreName: string) => {
    const current = formData.genres || [];
    if (current.includes(genreName)) {
      setFormData({
        ...formData,
        genres: current.filter((g) => g !== genreName),
      });
    } else {
      setFormData({ ...formData, genres: [...current, genreName] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.synopsis) {
      alert('Judul dan sinopsis anime wajib diisi!');
      return;
    }

    if (
      formData.publishStatus === 'scheduled' &&
      !formData.scheduledPublishAt
    ) {
      alert('Silakan tentukan tanggal dan waktu rilis otomatis!');
      return;
    }

    const animeToSave: Anime = {
      id: formData.id || `anime-${Date.now()}`,
      slug:
        formData.slug ||
        formData.title
          ?.toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-') + '-sub-indo',
      title: formData.title || '',
      japaneseTitle: formData.japaneseTitle,
      englishTitle: formData.englishTitle,
      synopsis: formData.synopsis || '',
      poster:
        formData.poster ||
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=700&auto=format&fit=crop&q=80',
      banner: formData.banner || formData.poster,
      trailerYoutubeId: formData.trailerYoutubeId,
      score: Number(formData.score) || 8.0,
      status: formData.status as AnimeStatus,
      type: formData.type as AnimeType,
      totalEpisodes: Number(formData.totalEpisodes) || 12,
      currentEpisode: Number(formData.currentEpisode) || 1,
      duration: formData.duration || '24 min per ep',
      releaseDay: formData.releaseDay as ReleaseDay,
      releaseTime: formData.releaseTime || '22:00 WIB',
      season: formData.season as AnimeSeason,
      year: Number(formData.year) || 2024,
      studio: formData.studio || 'Studio Animasi',
      genres: formData.genres || ['Action'],
      episodes: formData.episodes || [],
      featured: formData.featured || false,
      publishStatus: formData.publishStatus as PublishStatus,
      scheduledPublishAt:
        formData.publishStatus === 'scheduled'
          ? formData.scheduledPublishAt
          : undefined,
    };

    onSave(animeToSave);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-4xl bg-dark-surface border border-dark-border rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-dark-border flex items-center justify-between bg-dark-card/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {initialAnime ? 'Edit Informasi Anime' : 'Tambah Anime Baru'}
              </h3>
              <p className="text-xs text-gray-400">
                Lengkapi metadata dan atur opsi publikasi terjadwal
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-dark-hover"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Scheduled Publishing Card Options */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-dark-card via-dark-surface to-dark-card border border-brand-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <Clock className="w-4 h-4 text-brand-500" />
                <span>Pengaturan Status Publikasi (Scheduled Posting)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Option 1: Publish Now */}
              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'published'
                    ? 'bg-brand-600/20 border-brand-500 text-white shadow-glow-red'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="publishStatus"
                  value="published"
                  checked={formData.publishStatus === 'published'}
                  onChange={() =>
                    setFormData({ ...formData, publishStatus: 'published' })
                  }
                  className="accent-brand-600"
                />
                <div className="text-xs">
                  <span className="font-bold block text-white flex items-center gap-1">
                    <Send className="w-3.5 h-3.5 text-brand-400" />
                    Publikasikan Langsung
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Langsung tampil di website
                  </span>
                </div>
              </label>

              {/* Option 2: Scheduled Posting */}
              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'scheduled'
                    ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="publishStatus"
                  value="scheduled"
                  checked={formData.publishStatus === 'scheduled'}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      publishStatus: 'scheduled',
                      scheduledPublishAt:
                        formData.scheduledPublishAt || getDefaultScheduledTime(),
                    })
                  }
                  className="accent-cyan-500"
                />
                <div className="text-xs">
                  <span className="font-bold block text-white flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    Jadwalkan Rilis Otomatis
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Otomatis rilis di tanggal/jam
                  </span>
                </div>
              </label>

              {/* Option 3: Draft */}
              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'draft'
                    ? 'bg-amber-500/20 border-amber-500 text-white'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="publishStatus"
                  value="draft"
                  checked={formData.publishStatus === 'draft'}
                  onChange={() =>
                    setFormData({ ...formData, publishStatus: 'draft' })
                  }
                  className="accent-amber-500"
                />
                <div className="text-xs">
                  <span className="font-bold block text-white flex items-center gap-1">
                    <EyeOff className="w-3.5 h-3.5 text-amber-400" />
                    Simpan Draf (Hidden)
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Hanya terlihat di Admin
                  </span>
                </div>
              </label>
            </div>

            {/* Date & Time picker if Scheduled */}
            {formData.publishStatus === 'scheduled' && (
              <div className="p-3 bg-dark-surface rounded-xl border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in">
                <div>
                  <label className="block text-xs font-bold text-cyan-300">
                    Pilih Waktu Penayangan Otomatis:
                  </label>
                  <span className="text-[10px] text-gray-400">
                    Sistem akan otomatis mempublikasikan anime saat waktu tercapai
                  </span>
                </div>
                <input
                  type="datetime-local"
                  required
                  value={formData.scheduledPublishAt || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      scheduledPublishAt: e.target.value,
                    })
                  }
                  className="bg-dark-card text-xs text-white px-3 py-2 rounded-xl border border-cyan-500/50 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* MAL Quick Importer Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-900/30 via-dark-card to-cyan-950/30 border border-brand-500/30">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Auto-Fill Otomatis dari MyAnimeList (Jikan API)</span>
            </div>

            <form onSubmit={handleMALSearch} className="flex gap-2 relative">
              <input
                type="text"
                placeholder="Ketik judul anime (misal: Dandadan, Bleach, Solo Leveling)..."
                value={malQuery}
                onChange={(e) => setMalQuery(e.target.value)}
                className="flex-1 bg-dark-surface text-xs text-gray-200 placeholder-gray-500 px-3.5 py-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                disabled={isSearchingMAL}
                className="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-glow-red transition-all"
              >
                {isSearchingMAL ? (
                  <span className="animate-spin">⏳</span>
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>Cari & Isi Otomatis</span>
              </button>
            </form>

            {/* Search results dropdown */}
            {showMalDropdown && malResults.length > 0 && (
              <div className="mt-3 bg-dark-surface border border-dark-border rounded-xl p-2 space-y-1.5 max-h-48 overflow-y-auto">
                <div className="text-[10px] text-gray-400 font-bold uppercase px-2 py-1">
                  Pilih Anime untuk Mengisi Formulir:
                </div>
                {malResults.map((item: any) => (
                  <button
                    key={item.mal_id}
                    type="button"
                    onClick={() => handleSelectMALAnime(item)}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-dark-hover text-left transition-colors group"
                  >
                    <img
                      src={item.images?.jpg?.image_url}
                      alt={item.title}
                      className="w-8 h-11 object-cover rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-bold text-gray-200 group-hover:text-brand-400 truncate">
                        {item.title}
                      </h5>
                      <span className="text-[10px] text-gray-400">
                        {item.type} • Skor: {item.score || 'N/A'} • {item.year || 'TBA'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <form id="anime-form" onSubmit={handleSubmit} className="space-y-4">
            {/* Title & Japanese Title */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Judul Anime (Utama) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Contoh: Solo Leveling"
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Judul Jepang (Romaji / Kanji)
                </label>
                <input
                  type="text"
                  value={formData.japaneseTitle || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, japaneseTitle: e.target.value })
                  }
                  placeholder="Contoh: 俺だけレベルアップな件"
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            {/* Poster & Banner URL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Poster Image URL
                </label>
                <input
                  type="url"
                  value={formData.poster || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, poster: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  YouTube Trailer ID (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.trailerYoutubeId || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, trailerYoutubeId: e.target.value })
                  }
                  placeholder="Contoh: 916wT8uQj8A"
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            {/* Status, Type, Score, Episodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as AnimeStatus,
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                >
                  <option value="Ongoing">Ongoing (Tayang)</option>
                  <option value="Completed">Completed (Tamat)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Tipe
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as AnimeType,
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                >
                  <option value="TV">TV Series</option>
                  <option value="Movie">Movie</option>
                  <option value="OVA">OVA</option>
                  <option value="ONA">ONA</option>
                  <option value="Special">Special</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Skor MAL
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  max="10"
                  value={formData.score || 8.0}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      score: parseFloat(e.target.value),
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Total Episode
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.totalEpisodes || 12}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      totalEpisodes: parseInt(e.target.value),
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                />
              </div>
            </div>

            {/* Studio, Season, Year, Day, Time */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Studio
                </label>
                <input
                  type="text"
                  value={formData.studio || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, studio: e.target.value })
                  }
                  placeholder="MAPPA / ufotable"
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Musim
                </label>
                <select
                  value={formData.season}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      season: e.target.value as AnimeSeason,
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                >
                  <option value="Winter">Winter</option>
                  <option value="Spring">Spring</option>
                  <option value="Summer">Summer</option>
                  <option value="Fall">Fall</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Tahun
                </label>
                <input
                  type="number"
                  value={formData.year || 2024}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      year: parseInt(e.target.value),
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Hari Rilis
                </label>
                <select
                  value={formData.releaseDay}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      releaseDay: e.target.value as ReleaseDay,
                    })
                  }
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                >
                  <option value="Senin">Senin</option>
                  <option value="Selasa">Selasa</option>
                  <option value="Rabu">Rabu</option>
                  <option value="Kamis">Kamis</option>
                  <option value="Jumat">Jumat</option>
                  <option value="Sabtu">Sabtu</option>
                  <option value="Minggu">Minggu</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">
                  Jam Tayang (WIB)
                </label>
                <input
                  type="text"
                  value={formData.releaseTime || '22:00 WIB'}
                  onChange={(e) =>
                    setFormData({ ...formData, releaseTime: e.target.value })
                  }
                  placeholder="22:00 WIB"
                  className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
                />
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Sinopsis Bahasa Indonesia *
              </label>
              <textarea
                rows={4}
                required
                value={formData.synopsis || ''}
                onChange={(e) =>
                  setFormData({ ...formData, synopsis: e.target.value })
                }
                placeholder="Tulis ringkasan alur cerita anime..."
                className="w-full bg-dark-card text-xs text-gray-200 p-3 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
              />
            </div>

            {/* Genres Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-2">
                Pilih Genre Anime:
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 rounded-xl bg-dark-card border border-dark-border">
                {GENRE_LIST.map((g) => {
                  const isChecked = (formData.genres || []).includes(g.name);
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleGenreToggle(g.name)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        isChecked
                          ? 'bg-brand-600 text-white shadow-glow-red'
                          : 'bg-dark-surface text-gray-400 hover:text-white border border-dark-border'
                      }`}
                    >
                      {g.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured toggle */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-200">
                <input
                  type="checkbox"
                  checked={formData.featured || false}
                  onChange={(e) =>
                    setFormData({ ...formData, featured: e.target.checked })
                  }
                  className="rounded accent-brand-600 w-4 h-4"
                />
                <span>Tampilkan di Hero Banner Spotlight (Beranda)</span>
              </label>
            </div>
          </form>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-dark-border bg-dark-card/60 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-dark-surface text-gray-400 hover:text-white border border-dark-border text-xs font-bold"
          >
            Batal
          </button>
          <button
            type="submit"
            form="anime-form"
            className="px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-red flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>
              {formData.publishStatus === 'scheduled'
                ? 'Jadwalkan Penayangan'
                : 'Simpan Anime'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
