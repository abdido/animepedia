import React, { useState, useEffect } from 'react';
import { MessageSquare, Trash2, AlertTriangle, ThumbsUp, ShieldCheck } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Comment } from '../../types/anime';

export const AdminCommentsPage: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([]);

  const loadComments = () => {
    try {
      const raw = localStorage.getItem('animepedia_user_comments');
      const parsed: Comment[] = raw ? JSON.parse(raw) : [];
      setComments(parsed);
    } catch (e) {
      setComments([]);
    }
  };

  useEffect(() => {
    loadComments();
  }, []);

  const handleDeleteComment = (id: string) => {
    if (window.confirm('Hapus komentar ini?')) {
      const filtered = comments.filter((c) => c.id !== id);
      setComments(filtered);
      localStorage.setItem('animepedia_user_comments', JSON.stringify(filtered));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Hapus seluruh komentar komunitas?')) {
      localStorage.removeItem('animepedia_user_comments');
      setComments([]);
    }
  };

  return (
    <AdminLayout
      title="Moderasi Komentar Komunitas"
      subtitle="Tinjau dan kelola ulasan, komentar, dan sensor spoiler pengguna"
      actionButton={
        comments.length > 0 ? (
          <button
            onClick={handleClearAll}
            className="px-4 py-2 bg-rose-600/20 text-rose-400 hover:bg-rose-600 hover:text-white border border-rose-500/30 rounded-xl text-xs font-bold transition-all"
          >
            Hapus Semua Komentar
          </button>
        ) : undefined
      }
    >
      <div className="space-y-6">
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-500" />
              <h3 className="text-base font-bold text-white">
                Daftar Komentar Masuk ({comments.length})
              </h3>
            </div>
            <span className="text-xs text-gray-400">Penyimpanan Lokal Aktif</span>
          </div>

          {comments.length > 0 ? (
            <div className="space-y-3">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start justify-between gap-4 p-4 rounded-xl bg-dark-card border border-dark-border/80"
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <img
                      src={comment.userAvatar}
                      alt={comment.userName}
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-dark-border"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">
                          {comment.userName}
                        </span>
                        {comment.isSpoiler && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                            Spoiler
                          </span>
                        )}
                        <span className="text-[10px] text-gray-500">
                          {comment.createdAt}
                        </span>
                      </div>

                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                        {comment.content}
                      </p>

                      <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-400">
                        <span className="text-brand-400 font-semibold">
                          Anime ID: {comment.animeId}
                        </span>
                        {comment.episodeId && (
                          <span>• Ep: {comment.episodeId}</span>
                        )}
                        <span>• {comment.likes} Suka</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="p-2 rounded-lg bg-dark-surface hover:bg-rose-950/40 text-gray-400 hover:text-rose-400 border border-dark-border"
                    title="Hapus Komentar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-gray-400">
              Belum ada komentar pengguna yang tersimpan di database lokal.
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
