import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  Save,
  Server,
  Download,
  Play,
  Video,
  Clock,
  Send,
  EyeOff,
} from 'lucide-react';
import { Episode, VideoServer, DownloadLink, Anime, PublishStatus } from '../../types/anime';

interface EpisodeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (episode: Episode) => void;
  anime: Anime;
  initialEpisode?: Episode | null;
  suggestedEpisodeNumber?: number;
}

export const EpisodeFormModal: React.FC<EpisodeFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  anime,
  initialEpisode,
  suggestedEpisodeNumber = 1,
}) => {
  const getDefaultScheduledTime = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(22, 0, 0, 0);
    return tomorrow.toISOString().slice(0, 16);
  };

  const [formData, setFormData] = useState<Partial<Episode>>({
    episodeNumber: suggestedEpisodeNumber,
    title: '',
    releasedAt: new Date().toISOString().split('T')[0],
    duration: '24:00',
    thumbnailUrl: '',
    servers: [],
    downloads: [],
    publishStatus: 'published',
    scheduledPublishAt: getDefaultScheduledTime(),
  });

  useEffect(() => {
    if (initialEpisode) {
      setFormData({
        ...initialEpisode,
        publishStatus: initialEpisode.publishStatus || 'published',
        scheduledPublishAt:
          initialEpisode.scheduledPublishAt || getDefaultScheduledTime(),
      });
    } else {
      const epNum = suggestedEpisodeNumber;
      setFormData({
        episodeNumber: epNum,
        title: `${anime.title} Episode ${epNum} Subtitle Indonesia`,
        releasedAt: new Date().toISOString().split('T')[0],
        duration: '24:00',
        thumbnailUrl: anime.banner || anime.poster,
        publishStatus: 'published',
        scheduledPublishAt: getDefaultScheduledTime(),
        servers: [
          {
            id: 'srv-1',
            name: 'Server 1 (Fast CDN - 1080p)',
            type: 'mp4',
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            quality: '1080p',
          },
          {
            id: 'srv-2',
            name: 'Server 2 (Direct MP4 - 720p)',
            type: 'mp4',
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            quality: '720p',
          },
        ],
        downloads: [
          {
            quality: '1080p',
            size: '350 MB',
            servers: [
              { name: 'Google Drive', url: '#' },
              { name: 'Mega', url: '#' },
              { name: 'Acefile', url: '#' },
            ],
          },
          {
            quality: '720p',
            size: '220 MB',
            servers: [
              { name: 'Google Drive', url: '#' },
              { name: 'Mega', url: '#' },
              { name: 'Acefile', url: '#' },
            ],
          },
          {
            quality: '480p',
            size: '120 MB',
            servers: [
              { name: 'Google Drive', url: '#' },
              { name: 'Mega', url: '#' },
              { name: 'Acefile', url: '#' },
            ],
          },
        ],
      });
    }
  }, [initialEpisode, suggestedEpisodeNumber, anime, isOpen]);

  if (!isOpen) return null;

  // Server management helpers
  const handleAddServer = () => {
    const newSrv: VideoServer = {
      id: `srv-${Date.now()}`,
      name: `Server ${(formData.servers?.length || 0) + 1} (Direct HD)`,
      type: 'mp4',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      quality: '1080p',
    };
    setFormData({
      ...formData,
      servers: [...(formData.servers || []), newSrv],
    });
  };

  const handleUpdateServer = (index: number, updated: Partial<VideoServer>) => {
    const srvs = [...(formData.servers || [])];
    srvs[index] = { ...srvs[index], ...updated };
    setFormData({ ...formData, servers: srvs });
  };

  const handleRemoveServer = (index: number) => {
    const srvs = (formData.servers || []).filter((_, i) => i !== index);
    setFormData({ ...formData, servers: srvs });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const epNum = Number(formData.episodeNumber) || 1;

    if (
      formData.publishStatus === 'scheduled' &&
      !formData.scheduledPublishAt
    ) {
      alert('Silakan tentukan tanggal dan waktu penayangan otomatis!');
      return;
    }

    const episodeToSave: Episode = {
      id: formData.id || `${anime.id}-ep-${epNum}`,
      episodeNumber: epNum,
      title: formData.title || `${anime.title} Episode ${epNum} Sub Indo`,
      slug:
        formData.slug ||
        `${anime.slug || anime.id}-episode-${epNum}`,
      releasedAt: formData.releasedAt || new Date().toISOString().split('T')[0],
      duration: formData.duration || '24:00',
      thumbnailUrl: formData.thumbnailUrl || anime.poster,
      servers: formData.servers || [],
      downloads: formData.downloads || [],
      publishStatus: formData.publishStatus as PublishStatus,
      scheduledPublishAt:
        formData.publishStatus === 'scheduled'
          ? formData.scheduledPublishAt
          : undefined,
    };

    onSave(episodeToSave);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-3xl bg-dark-surface border border-dark-border rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-dark-border flex items-center justify-between bg-dark-card/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
              <Play className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {initialEpisode ? 'Edit Episode & Server' : 'Rilis / Tambah Episode Baru'}
              </h3>
              <p className="text-xs text-gray-400 truncate max-w-sm">{anime.title}</p>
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
        <form
          id="episode-form"
          onSubmit={handleSubmit}
          className="p-6 overflow-y-auto space-y-6 flex-1"
        >
          {/* Scheduled Publishing Option for Episode */}
          <div className="p-4 rounded-2xl bg-dark-card/60 border border-brand-500/30 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-500" />
              <span>Opsi Penjadwalan Rilis Episode</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'published'
                    ? 'bg-brand-600/20 border-brand-500 text-white shadow-glow-red'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="epPublishStatus"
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
                    Rilis Sekarang
                  </span>
                  <span className="text-[10px] text-gray-400">Siap ditonton publik</span>
                </div>
              </label>

              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'scheduled'
                    ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="epPublishStatus"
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
                    Jadwalkan Episode
                  </span>
                  <span className="text-[10px] text-gray-400">Otomatis rilis nanti</span>
                </div>
              </label>

              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  formData.publishStatus === 'draft'
                    ? 'bg-amber-500/20 border-amber-500 text-white'
                    : 'bg-dark-surface border-dark-border text-gray-400 hover:text-white'
                }`}
              >
                <input
                  type="radio"
                  name="epPublishStatus"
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
                    Simpan Draf
                  </span>
                  <span className="text-[10px] text-gray-400">Belum dipublikasikan</span>
                </div>
              </label>
            </div>

            {formData.publishStatus === 'scheduled' && (
              <div className="p-3 bg-dark-surface rounded-xl border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in">
                <div>
                  <label className="block text-xs font-bold text-cyan-300">
                    Waktu Penayangan Episode:
                  </label>
                  <span className="text-[10px] text-gray-400">
                    Episode akan otomatis terbuka bagi penonton saat waktu tiba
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

          {/* Episode Number, Title, Duration, Date */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Nomor Episode *
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.episodeNumber || 1}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    episodeNumber: parseInt(e.target.value),
                    title: `${anime.title} Episode ${e.target.value} Subtitle Indonesia`,
                  })
                }
                className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
              />
            </div>

            <div className="col-span-1 sm:col-span-2">
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Judul Episode *
              </label>
              <input
                type="text"
                required
                value={formData.title || ''}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Durasi</label>
              <input
                type="text"
                value={formData.duration || '24:00'}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
                className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
              />
            </div>
          </div>

          {/* Thumbnail URL & Release Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Thumbnail Image URL
              </label>
              <input
                type="url"
                value={formData.thumbnailUrl || ''}
                onChange={(e) =>
                  setFormData({ ...formData, thumbnailUrl: e.target.value })
                }
                placeholder="https://..."
                className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Tanggal Rilis
              </label>
              <input
                type="date"
                value={formData.releasedAt || ''}
                onChange={(e) =>
                  setFormData({ ...formData, releasedAt: e.target.value })
                }
                className="w-full bg-dark-card text-xs text-gray-200 p-2.5 rounded-xl border border-dark-border"
              />
            </div>
          </div>

          {/* Video Stream Servers Builder */}
          <div className="p-4 rounded-2xl bg-dark-card/50 border border-dark-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-brand-500" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Server Pemutar Video ({formData.servers?.length || 0})
                </h4>
              </div>

              <button
                type="button"
                onClick={handleAddServer}
                className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1 shadow-glow-red"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Server</span>
              </button>
            </div>

            {/* Server rows */}
            <div className="space-y-3">
              {(formData.servers || []).map((srv, index) => (
                <div
                  key={srv.id || index}
                  className="p-3 bg-dark-surface border border-dark-border rounded-xl space-y-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      placeholder="Nama Server (misal: Server 1 Fast CDN)"
                      value={srv.name}
                      onChange={(e) =>
                        handleUpdateServer(index, { name: e.target.value })
                      }
                      className="bg-dark-card text-xs text-gray-200 p-2 rounded-lg border border-dark-border sm:col-span-2"
                    />

                    <select
                      value={srv.quality || '1080p'}
                      onChange={(e) =>
                        handleUpdateServer(index, {
                          quality: e.target.value as any,
                        })
                      }
                      className="bg-dark-card text-xs text-gray-200 p-2 rounded-lg border border-dark-border"
                    >
                      <option value="1080p">1080p HD</option>
                      <option value="720p">720p HD</option>
                      <option value="480p">480p SD</option>
                      <option value="360p">360p Low</option>
                    </select>

                    <div className="flex items-center gap-2">
                      <select
                        value={srv.type}
                        onChange={(e) =>
                          handleUpdateServer(index, { type: e.target.value as any })
                        }
                        className="flex-1 bg-dark-card text-xs text-gray-200 p-2 rounded-lg border border-dark-border"
                      >
                        <option value="mp4">Direct MP4</option>
                        <option value="hls">HLS (.m3u8)</option>
                        <option value="embed">Embed (Iframe)</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRemoveServer(index)}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-950/40 hover:text-rose-300"
                        title="Hapus Server"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="URL Video Stream / Embed URL (https://...)"
                    value={srv.url}
                    onChange={(e) =>
                      handleUpdateServer(index, { url: e.target.value })
                    }
                    className="w-full bg-dark-card text-xs text-gray-200 p-2 rounded-lg border border-dark-border font-mono text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </form>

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
            form="episode-form"
            className="px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-red flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>
              {formData.publishStatus === 'scheduled'
                ? 'Jadwalkan Episode'
                : 'Simpan Episode'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
