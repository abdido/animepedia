import React, { useState, useEffect } from 'react';
import { MessageSquare, Heart, Send, AlertTriangle, User, ThumbsUp } from 'lucide-react';
import { Comment } from '../../types/anime';
import { getStoredComments, saveComment, toggleCommentLike } from '../../services/storageService';

interface CommentSectionProps {
  animeId: string;
  episodeId?: string;
  animeTitle: string;
}

const DEFAULT_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
];

export const CommentSection: React.FC<CommentSectionProps> = ({
  animeId,
  episodeId,
  animeTitle,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [userName, setUserName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [unmaskedSpoilers, setUnmaskedSpoilers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Initial comments with seed mock discussion if empty
    const stored = getStoredComments(animeId, episodeId);
    if (stored.length === 0) {
      const initialMocks: Comment[] = [
        {
          id: 'mock-1',
          animeId,
          episodeId,
          userName: 'WibuSejati99',
          userAvatar: DEFAULT_AVATARS[0],
          content: `Animasi episode ini gila banget grafisnya, MAPPA/ufotable gak pernah ngecewain! Sound effect-nya juga mantap.`,
          createdAt: '2 jam yang lalu',
          likes: 24,
          isLiked: false,
          isSpoiler: false,
        },
        {
          id: 'mock-2',
          animeId,
          episodeId,
          userName: 'OtakuGamerID',
          userAvatar: DEFAULT_AVATARS[1],
          content: `Plot twist di bagian akhir bener-bener gak terduga, gasabar nunggu episode minggu depan!`,
          createdAt: '5 jam yang lalu',
          likes: 15,
          isLiked: false,
          isSpoiler: true,
        },
      ];
      setComments(initialMocks);
    } else {
      setComments(stored);
    }
  }, [animeId, episodeId]);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: 'cmt-' + Date.now(),
      animeId,
      episodeId,
      userName: userName.trim() || 'Wibu Pengelana',
      userAvatar: DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)],
      content: commentText.trim(),
      createdAt: 'Baru saja',
      likes: 0,
      isLiked: false,
      isSpoiler,
    };

    saveComment(newComment);
    setComments([newComment, ...comments]);
    setCommentText('');
    setIsSpoiler(false);
  };

  const handleLike = (commentId: string) => {
    toggleCommentLike(commentId);
    setComments(
      comments.map((c) => {
        if (c.id === commentId) {
          const nextLiked = !c.isLiked;
          return {
            ...c,
            isLiked: nextLiked,
            likes: c.likes + (nextLiked ? 1 : -1),
          };
        }
        return c;
      })
    );
  };

  const toggleSpoilerVisibility = (commentId: string) => {
    setUnmaskedSpoilers((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-xl p-5 my-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand-500" />
          <h3 className="text-sm sm:text-base font-bold text-white">
            Diskusi & Komentar ({comments.length})
          </h3>
        </div>
        <span className="text-xs text-gray-400">Jaga etika & gunakan tag spoiler</span>
      </div>

      {/* Post Comment Box */}
      <form onSubmit={handleSubmitComment} className="mb-6 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Nama panggilan (opsional)..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="sm:w-1/3 bg-dark-card text-xs text-gray-200 placeholder-gray-500 px-3 py-2 rounded-lg border border-dark-border focus:outline-none focus:border-brand-500"
          />
          <div className="flex-1 flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-gray-300 cursor-pointer select-none bg-dark-card px-3 py-2 rounded-lg border border-dark-border hover:border-brand-500/50">
              <input
                type="checkbox"
                checked={isSpoiler}
                onChange={(e) => setIsSpoiler(e.target.checked)}
                className="rounded accent-brand-600"
              />
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>Mengandung Spoiler</span>
            </label>
          </div>
        </div>

        <div className="relative">
          <textarea
            rows={3}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Tulis ulasan, teori, atau pendapatmu tentang episode ini..."
            className="w-full bg-dark-card text-xs text-gray-200 placeholder-gray-500 p-3 rounded-lg border border-dark-border focus:outline-none focus:border-brand-500 resize-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!commentText.trim()}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              commentText.trim()
                ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-red'
                : 'bg-dark-card text-gray-500 cursor-not-allowed border border-dark-border'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Komentar</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => {
          const isRevealed = unmaskedSpoilers[comment.id];

          return (
            <div
              key={comment.id}
              className="flex gap-3 p-3 rounded-xl bg-dark-card/60 border border-dark-border/60"
            >
              <img
                src={comment.userAvatar}
                alt={comment.userName}
                className="w-9 h-9 rounded-full object-cover shrink-0 border border-dark-border"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-200">
                      {comment.userName}
                    </span>
                    {comment.isSpoiler && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        Spoiler
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500">{comment.createdAt}</span>
                </div>

                {/* Comment Content (With Spoiler Mask if needed) */}
                <div className="mt-1.5 text-xs text-gray-300 leading-relaxed">
                  {comment.isSpoiler && !isRevealed ? (
                    <div
                      onClick={() => toggleSpoilerVisibility(comment.id)}
                      className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-between cursor-pointer hover:bg-amber-500/20 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-[11px]">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        <span>Komentar ini ditandai mengandung spoiler. Klik untuk melihat.</span>
                      </div>
                      <span className="text-[10px] font-bold underline">Buka</span>
                    </div>
                  ) : (
                    <p>{comment.content}</p>
                  )}
                </div>

                {/* Action: Like Button */}
                <div className="flex items-center gap-4 mt-2 pt-2 border-t border-dark-border/40 text-[11px]">
                  <button
                    onClick={() => handleLike(comment.id)}
                    className={`flex items-center gap-1 transition-colors ${
                      comment.isLiked
                        ? 'text-brand-400 font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <ThumbsUp
                      className={`w-3.5 h-3.5 ${
                        comment.isLiked ? 'fill-brand-400' : ''
                      }`}
                    />
                    <span>{comment.likes || 0} Suka</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
