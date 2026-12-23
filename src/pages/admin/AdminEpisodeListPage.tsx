import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  PlayCircle,
  PlusCircle,
  Edit,
  Trash2,
  ArrowLeft,
  Server,
  Download,
  ExternalLink,
  Film,
  Clock,
  Sparkles,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { EpisodeFormModal } from '../../components/admin/EpisodeFormModal';
import {
  getAnimeById,
  createEpisode,
  updateEpisode,
  deleteEpisode,
} from '../../services/animeService';
import { Anime, Episode } from '../../types/anime';

export const AdminEpisodeListPage: React.FC = () => {
  const { animeId } = useParams<{ animeId: string }>();
  const navigate = useNavigate();

  const [anime, setAnime] = useState<Anime | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState<Episode | null>(null);

  const loadData = () => {
    if (!animeId) return;
    const found = getAnimeById(animeId);
    setAnime(found ? { ...found } : null);
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener('animepedia_db_updated', handleUpdate);
    return () => window.removeEventListener('animepedia_db_updated', handleUpdate);
  }, [animeId]);

  if (!anime) {
    return (
      <AdminLayout title="Kelola Episode">
        <div className="p-8 text-center bg-dark-surface rounded-2xl border border-dark-border">
          <Film className="w-12 h-12 text-gray-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-2">Anime Tidak Ditemukan</h3>
          <Link
            to="/admin/anime"
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold inline-block"
          >
            Kembali ke Daftar Anime
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const handleSaveEpisode = (ep: Episode) => {
    if (editingEpisode) {
      updateEpisode(anime.id, editingEpisode.id, ep);
    } else {
      createEpisode(anime.id, ep);
    }
    loadData();
  };

  const handleDeleteEp = (epId: string, epNum: number) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus Episode ${epNum}?`)) {
      deleteEpisode(anime.id, epId);
      loadData();
    }
  };

  const nextEpNum =
    anime.episodes && anime.episodes.length > 0
      ? Math.max(...anime.episodes.map((e) => e.episodeNumber)) + 1
      : 1;

  return (
    <AdminLayout
      title={`Kelola Episode: ${anime.title}`}
      subtitle={`Total ${anime.episodes?.length || 0} Episode terdaftar`}
      actionButton={
        <div className="flex items-center gap-2">
          <Link
            to="/admin/anime"
            className="px-3.5 py-2.5 rounded-xl bg-dark-surface hover:bg-dark-hover text-gray-300 border border-dark-border text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </Link>

          <button
            onClick={() => {
              setEditingEpisode(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-2 shadow-glow-red transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Rilis Episode {nextEpNum}</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Anime Summary Banner */}
        <div className="flex items-center gap-4 p-4 bg-dark-surface border border-dark-border rounded-2xl">
          <img
            src={anime.poster}
            alt={anime.title}
            className="w-16 h-22 object-cover rounded-xl shrink-0 bg-dark-card border border-dark-border"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-white truncate">{anime.title}</h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Status: <b className="text-brand-400">{anime.status}</b> • Studio: {anime.studio} • Tipe: {anime.type}
            </p>
            <div className="flex items-center gap-3 mt-2 text-xs">
              <Link
                to={`/anime/${anime.slug || anime.id}`}
                target="_blank"
                className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Lihat di Website</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Episode Table */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-dark-card/60 border-b border-dark-border text-gray-400 font-bold uppercase text-[10px]">
                  <th className="p-4">Episode</th>
                  <th className="p-4">Judul Episode</th>
                  <th className="p-4">Tanggal Rilis</th>
                  <th className="p-4">Durasi</th>
                  <th className="p-4">Server Video</th>
                  <th className="p-4">Download Links</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border/50 text-gray-300">
                {anime.episodes && anime.episodes.length > 0 ? (
                  anime.episodes.map((ep) => (
                    <tr key={ep.id} className="hover:bg-dark-hover/40 transition-colors">
                      <td className="p-4 font-black text-brand-400 text-sm">
                        EP {ep.episodeNumber}
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-white truncate max-w-sm">
                          {ep.title}
                        </div>
                      </td>
                      <td className="p-4 text-gray-400">{ep.releasedAt}</td>
                      <td className="p-4">{ep.duration || '24:00'}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {ep.servers && ep.servers.length > 0 ? (
                            ep.servers.map((srv) => (
                              <span
                                key={srv.id}
                                className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                              >
                                {srv.name.split('(')[0].trim()} ({srv.quality})
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-500">-</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {ep.downloads?.length || 0} Kualitas
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/watch/${anime.slug || anime.id}/${ep.slug || ep.episodeNumber}`}
                            target="_blank"
                            className="p-1.5 rounded-lg bg-dark-card hover:bg-brand-600 text-gray-300 hover:text-white"
                            title="Tonton Preview"
                          >
                            <PlayCircle className="w-4 h-4" />
                          </Link>

                          <button
                            onClick={() => {
                              setEditingEpisode(ep);
                              setIsModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-dark-card hover:bg-dark-hover text-gray-300 hover:text-white"
                            title="Edit Episode & Server"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteEp(ep.id, ep.episodeNumber)}
                            className="p-1.5 rounded-lg bg-dark-card hover:bg-rose-950/40 text-gray-400 hover:text-rose-400"
                            title="Hapus Episode"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-400">
                      Belum ada episode untuk anime ini. Klik "Rilis Episode Baru" untuk menambahkan!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Episode Modal */}
      <EpisodeFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEpisode}
        anime={anime}
        initialEpisode={editingEpisode}
        suggestedEpisodeNumber={nextEpNum}
      />
    </AdminLayout>
  );
};
