import { WatchHistoryItem, BookmarkItem, Comment } from '../types/anime';

const STORAGE_KEYS = {
  HISTORY: 'animepedia_watch_history',
  BOOKMARKS: 'animepedia_bookmarks',
  COMMENTS: 'animepedia_user_comments',
  PLAYER_SETTINGS: 'animepedia_player_settings',
};

// ==================== WATCH HISTORY ====================
export const getWatchHistory = (): WatchHistoryItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to get watch history:', e);
    return [];
  }
};

export const saveWatchHistory = (item: WatchHistoryItem): void => {
  try {
    const history = getWatchHistory();
    // Remove if already exists for this anime to put it at the top
    const filtered = history.filter((h) => h.animeId !== item.animeId);
    filtered.unshift(item);
    // Limit to last 50 items
    const limited = filtered.slice(0, 50);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(limited));
  } catch (e) {
    console.error('Failed to save watch history:', e);
  }
};

export const getHistoryForEpisode = (
  animeId: string,
  episodeId: string
): WatchHistoryItem | undefined => {
  const history = getWatchHistory();
  return history.find((h) => h.animeId === animeId && h.episodeId === episodeId);
};

export const removeWatchHistoryItem = (animeId: string): void => {
  try {
    const history = getWatchHistory().filter((h) => h.animeId !== animeId);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Failed to remove history item:', e);
  }
};

export const clearAllWatchHistory = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (e) {
    console.error('Failed to clear watch history:', e);
  }
};

// ==================== BOOKMARKS ====================
export const getBookmarks = (): BookmarkItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to get bookmarks:', e);
    return [];
  }
};

export const isAnimeBookmarked = (animeId: string): boolean => {
  const bookmarks = getBookmarks();
  return bookmarks.some((b) => b.animeId === animeId);
};

export const toggleBookmark = (item: Omit<BookmarkItem, 'addedAt'>): boolean => {
  try {
    const bookmarks = getBookmarks();
    const index = bookmarks.findIndex((b) => b.animeId === item.animeId);
    if (index >= 0) {
      // Remove
      bookmarks.splice(index, 1);
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
      return false;
    } else {
      // Add
      bookmarks.unshift({
        ...item,
        addedAt: Date.now(),
      });
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
      return true;
    }
  } catch (e) {
    console.error('Failed to toggle bookmark:', e);
    return false;
  }
};

export const updateBookmarkCategory = (
  animeId: string,
  category: 'watching' | 'plan_to_watch' | 'completed'
): void => {
  try {
    const bookmarks = getBookmarks();
    const target = bookmarks.find((b) => b.animeId === animeId);
    if (target) {
      target.category = category;
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    }
  } catch (e) {
    console.error('Failed to update bookmark category:', e);
  }
};

// ==================== COMMENTS ====================
export const getStoredComments = (animeId: string, episodeId?: string): Comment[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const allComments: Comment[] = raw ? JSON.parse(raw) : [];
    return allComments.filter((c) => {
      if (episodeId) {
        return c.animeId === animeId && c.episodeId === episodeId;
      }
      return c.animeId === animeId;
    });
  } catch (e) {
    console.error('Failed to get comments:', e);
    return [];
  }
};

export const saveComment = (comment: Comment): void => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const allComments: Comment[] = raw ? JSON.parse(raw) : [];
    allComments.unshift(comment);
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(allComments));
  } catch (e) {
    console.error('Failed to save comment:', e);
  }
};

export const toggleCommentLike = (commentId: string): void => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    if (!raw) return;
    const allComments: Comment[] = JSON.parse(raw);
    const target = allComments.find((c) => c.id === commentId);
    if (target) {
      target.isLiked = !target.isLiked;
      target.likes += target.isLiked ? 1 : -1;
      localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(allComments));
    }
  } catch (e) {
    console.error('Failed to toggle comment like:', e);
  }
};
