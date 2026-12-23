import React, { createContext, useContext, useState, useEffect } from 'react';
import { BookmarkItem, WatchHistoryItem, Anime } from '../types/anime';
import {
  getBookmarks,
  toggleBookmark,
  isAnimeBookmarked,
  getWatchHistory,
  saveWatchHistory,
  removeWatchHistoryItem,
  clearAllWatchHistory,
} from '../services/storageService';
import { checkAndExecuteScheduledPublishes } from '../services/animeService';

interface AppContextType {
  bookmarks: BookmarkItem[];
  history: WatchHistoryItem[];
  isBookmarked: (animeId: string) => boolean;
  toggleAnimeBookmark: (anime: Anime) => boolean;
  recordHistory: (item: WatchHistoryItem) => void;
  removeHistory: (animeId: string) => void;
  clearHistory: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isTheaterMode: boolean;
  setIsTheaterMode: React.Dispatch<React.SetStateAction<boolean>>;
  isLightsOff: boolean;
  setIsLightsOff: React.Dispatch<React.SetStateAction<boolean>>;
  trailerId: string | null;
  openTrailer: (youtubeId: string) => void;
  closeTrailer: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isLightsOff, setIsLightsOff] = useState(false);
  const [trailerId, setTrailerId] = useState<string | null>(null);

  useEffect(() => {
    setBookmarks(getBookmarks());
    setHistory(getWatchHistory());

    // Auto-publish scheduler runner (checks every 10 seconds)
    checkAndExecuteScheduledPublishes();
    const interval = setInterval(() => {
      checkAndExecuteScheduledPublishes();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleToggleBookmark = (anime: Anime): boolean => {
    const isAdded = toggleBookmark({
      animeId: anime.id,
      animeTitle: anime.title,
      animePoster: anime.poster,
      animeStatus: anime.status,
      animeScore: anime.score,
      genres: anime.genres,
      totalEpisodes: anime.totalEpisodes,
      category: 'watching',
    });
    setBookmarks(getBookmarks());
    return isAdded;
  };

  const handleRecordHistory = (item: WatchHistoryItem) => {
    saveWatchHistory(item);
    setHistory(getWatchHistory());
  };

  const handleRemoveHistory = (animeId: string) => {
    removeWatchHistoryItem(animeId);
    setHistory(getWatchHistory());
  };

  const handleClearHistory = () => {
    clearAllWatchHistory();
    setHistory([]);
  };

  const openTrailer = (id: string) => setTrailerId(id);
  const closeTrailer = () => setTrailerId(null);

  return (
    <AppContext.Provider
      value={{
        bookmarks,
        history,
        isBookmarked: (id) => isAnimeBookmarked(id),
        toggleAnimeBookmark: handleToggleBookmark,
        recordHistory: handleRecordHistory,
        removeHistory: handleRemoveHistory,
        clearHistory: handleClearHistory,
        searchQuery,
        setSearchQuery,
        isTheaterMode,
        setIsTheaterMode,
        isLightsOff,
        setIsLightsOff,
        trailerId,
        openTrailer,
        closeTrailer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
