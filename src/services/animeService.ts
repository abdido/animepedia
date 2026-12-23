import {
  Anime,
  AnimeStatus,
  AnimeType,
  AnimeSeason,
  Episode,
  ReleaseDay,
  PublishStatus,
  ScheduledQueueItem,
  VideoServer,
  DownloadLink,
} from '../types/anime';
import { ANIME_DATABASE } from '../data/animeData';

const STORAGE_KEYS = {
  CUSTOM_DB: 'animepedia_anime_database_v1',
  ANNOUNCEMENT: 'animepedia_announcement_text',
};

// Check if an item is publicly viewable
export const isItemPublished = (item?: {
  publishStatus?: PublishStatus;
  scheduledPublishAt?: string;
}): boolean => {
  if (!item) return true;
  if (!item.publishStatus || item.publishStatus === 'published') return true;
  if (item.publishStatus === 'draft') return false;
  if (item.publishStatus === 'scheduled') {
    if (!item.scheduledPublishAt) return true;
    return new Date(item.scheduledPublishAt).getTime() <= Date.now();
  }
  return true;
};

// Auto-publish background runner check
export const checkAndExecuteScheduledPublishes = (): {
  publishedCount: number;
  items: string[];
} => {
  const db = getActiveDatabase();
  let changed = false;
  let publishedCount = 0;
  const items: string[] = [];
  const now = Date.now();

  db.forEach((anime) => {
    // Check scheduled anime
    if (
      anime.publishStatus === 'scheduled' &&
      anime.scheduledPublishAt &&
      new Date(anime.scheduledPublishAt).getTime() <= now
    ) {
      anime.publishStatus = 'published';
      changed = true;
      publishedCount++;
      items.push(`Anime: ${anime.title}`);
    }

    // Check scheduled episodes
    if (anime.episodes && anime.episodes.length > 0) {
      anime.episodes.forEach((ep) => {
        if (
          ep.publishStatus === 'scheduled' &&
          ep.scheduledPublishAt &&
          new Date(ep.scheduledPublishAt).getTime() <= now
        ) {
          ep.publishStatus = 'published';
          changed = true;
          publishedCount++;
          items.push(`${anime.title} Episode ${ep.episodeNumber}`);
        }
      });
    }
  });

  if (changed) {
    saveActiveDatabase(db);
  }

  return { publishedCount, items };
};

// Initialize database from localStorage or fallback to initial ANIME_DATABASE
export const getActiveDatabase = (): Anime[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_DB);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load database from localStorage:', e);
  }
  return [...ANIME_DATABASE];
};

// Save active database to localStorage
export const saveActiveDatabase = (db: Anime[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_DB, JSON.stringify(db));
    window.dispatchEvent(new Event('animepedia_db_updated'));
  } catch (e) {
    console.error('Failed to save database to localStorage:', e);
  }
};

export interface AnimeFilterOptions {
  genre?: string;
  status?: AnimeStatus | 'All';
  type?: AnimeType | 'All';
  season?: AnimeSeason | 'All';
  year?: number | 'All';
  sortBy?: 'score' | 'popularity' | 'latest' | 'title';
  search?: string;
  includeDrafts?: boolean;
}

// Get all anime (public filter applies by default)
export const getAllAnime = (includeUnpublished: boolean = false): Anime[] => {
  const db = getActiveDatabase();
  if (includeUnpublished) return db;

  return db
    .filter((a) => isItemPublished(a))
    .map((anime) => ({
      ...anime,
      episodes: (anime.episodes || []).filter((ep) => isItemPublished(ep)),
    }));
};

export const getFeaturedAnime = (): Anime[] => {
  const list = getAllAnime(false);
  const featured = list.filter((a) => a.featured);
  return featured.length > 0 ? featured : list.slice(0, 6);
};

export const getOngoingAnime = (limit?: number): Anime[] => {
  const list = getAllAnime(false).filter((a) => a.status === 'Ongoing');
  return limit ? list.slice(0, limit) : list;
};

export const getCompletedAnime = (limit?: number): Anime[] => {
  const list = getAllAnime(false).filter((a) => a.status === 'Completed');
  return limit ? list.slice(0, limit) : list;
};

export const getTopRankedAnime = (limit: number = 10): Anime[] => {
  return [...getAllAnime(false)]
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

export const getAnimeById = (
  idOrSlug: string,
  includeUnpublished: boolean = false
): Anime | undefined => {
  const db = getActiveDatabase();
  const anime = db.find(
    (a) =>
      a.id.toLowerCase() === idOrSlug.toLowerCase() ||
      a.slug.toLowerCase() === idOrSlug.toLowerCase()
  );

  if (!anime) return undefined;
  if (!includeUnpublished && !isItemPublished(anime)) return undefined;

  if (includeUnpublished) return anime;

  return {
    ...anime,
    episodes: (anime.episodes || []).filter((ep) => isItemPublished(ep)),
  };
};

export const getEpisodeById = (
  animeIdOrSlug: string,
  episodeIdOrNumber: string | number,
  includeUnpublished: boolean = false
): { anime: Anime; episode: Episode } | null => {
  const anime = getAnimeById(animeIdOrSlug, includeUnpublished);
  if (!anime) return null;

  const episodesPool = includeUnpublished
    ? anime.episodes
    : (anime.episodes || []).filter((ep) => isItemPublished(ep));

  let episode: Episode | undefined;
  if (typeof episodeIdOrNumber === 'number' || !isNaN(Number(episodeIdOrNumber))) {
    const epNum = Number(episodeIdOrNumber);
    episode = episodesPool.find((ep) => ep.episodeNumber === epNum);
  } else {
    episode = episodesPool.find(
      (ep) =>
        ep.id.toLowerCase() === episodeIdOrNumber.toLowerCase() ||
        ep.slug.toLowerCase() === episodeIdOrNumber.toLowerCase()
    );
  }

  if (!episode && episodesPool.length > 0) {
    episode = episodesPool[0];
  }

  return episode ? { anime, episode } : null;
};

export const getRelatedAnime = (animeId: string, limit: number = 6): Anime[] => {
  const list = getAllAnime(false);
  const current = getAnimeById(animeId, false);
  if (!current) return list.slice(0, limit);

  return list
    .filter((a) => a.id !== animeId && a.genres.some((g) => current.genres.includes(g)))
    .slice(0, limit);
};

export const filterAnime = (options: AnimeFilterOptions): Anime[] => {
  let results = getAllAnime(options.includeDrafts || false);

  if (options.search && options.search.trim() !== '') {
    const query = options.search.toLowerCase().trim();
    results = results.filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        (a.japaneseTitle && a.japaneseTitle.toLowerCase().includes(query)) ||
        (a.englishTitle && a.englishTitle.toLowerCase().includes(query)) ||
        a.genres.some((g) => g.toLowerCase().includes(query)) ||
        a.studio.toLowerCase().includes(query)
    );
  }

  if (options.genre && options.genre !== 'all') {
    results = results.filter((a) =>
      a.genres.some((g) => g.toLowerCase() === options.genre?.toLowerCase())
    );
  }

  if (options.status && options.status !== 'All') {
    results = results.filter((a) => a.status === options.status);
  }

  if (options.type && options.type !== 'All') {
    results = results.filter((a) => a.type === options.type);
  }

  if (options.season && options.season !== 'All') {
    results = results.filter((a) => a.season === options.season);
  }

  if (options.year && options.year !== 'All') {
    results = results.filter((a) => a.year === Number(options.year));
  }

  // Sort
  if (options.sortBy) {
    switch (options.sortBy) {
      case 'score':
        results.sort((a, b) => b.score - a.score);
        break;
      case 'popularity':
        results.sort((a, b) => (a.popularity || 999) - (b.popularity || 999));
        break;
      case 'title':
        results.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'latest':
      default:
        results.sort((a, b) => b.year - a.year);
        break;
    }
  }

  return results;
};

export const getAnimeAZGroups = (): { letter: string; list: Anime[] }[] => {
  const list = getAllAnime(false);
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const result: { letter: string; list: Anime[] }[] = [];

  const numericList = list
    .filter((a) => {
      const firstChar = a.title.trim().charAt(0).toUpperCase();
      return !/[A-Z]/.test(firstChar);
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  if (numericList.length > 0) {
    result.push({ letter: '#', list: numericList });
  }

  letters.forEach((letter) => {
    const letterList = list
      .filter((a) => a.title.trim().toUpperCase().startsWith(letter))
      .sort((a, b) => a.title.localeCompare(b.title));

    if (letterList.length > 0) {
      result.push({ letter, list: letterList });
    }
  });

  return result;
};

// =========================================================================
// SCHEDULED POSTS QUEUE & CMS MANAGEMENT
// =========================================================================

export const getScheduledQueue = (): ScheduledQueueItem[] => {
  const db = getActiveDatabase();
  const queue: ScheduledQueueItem[] = [];

  db.forEach((anime) => {
    if (anime.publishStatus === 'scheduled' && anime.scheduledPublishAt) {
      queue.push({
        id: `sched-anime-${anime.id}`,
        type: 'anime',
        animeId: anime.id,
        animeTitle: anime.title,
        poster: anime.poster,
        scheduledPublishAt: anime.scheduledPublishAt,
        createdAt: anime.year.toString(),
      });
    }

    if (anime.episodes && anime.episodes.length > 0) {
      anime.episodes.forEach((ep) => {
        if (ep.publishStatus === 'scheduled' && ep.scheduledPublishAt) {
          queue.push({
            id: `sched-ep-${ep.id}`,
            type: 'episode',
            animeId: anime.id,
            animeTitle: anime.title,
            episodeId: ep.id,
            episodeNumber: ep.episodeNumber,
            episodeTitle: ep.title,
            poster: ep.thumbnailUrl || anime.poster,
            scheduledPublishAt: ep.scheduledPublishAt,
            createdAt: ep.releasedAt,
          });
        }
      });
    }
  });

  return queue.sort(
    (a, b) =>
      new Date(a.scheduledPublishAt).getTime() -
      new Date(b.scheduledPublishAt).getTime()
  );
};

export const publishNow = (
  type: 'anime' | 'episode',
  animeId: string,
  episodeId?: string
): boolean => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return false;

  if (type === 'anime') {
    anime.publishStatus = 'published';
    saveActiveDatabase(db);
    return true;
  } else if (type === 'episode' && episodeId) {
    const ep = anime.episodes?.find((e) => e.id === episodeId);
    if (ep) {
      ep.publishStatus = 'published';
      saveActiveDatabase(db);
      return true;
    }
  }
  return false;
};

export const cancelScheduleToDraft = (
  type: 'anime' | 'episode',
  animeId: string,
  episodeId?: string
): boolean => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return false;

  if (type === 'anime') {
    anime.publishStatus = 'draft';
    saveActiveDatabase(db);
    return true;
  } else if (type === 'episode' && episodeId) {
    const ep = anime.episodes?.find((e) => e.id === episodeId);
    if (ep) {
      ep.publishStatus = 'draft';
      saveActiveDatabase(db);
      return true;
    }
  }
  return false;
};

export const rescheduleItem = (
  type: 'anime' | 'episode',
  animeId: string,
  newDateTimeIso: string,
  episodeId?: string
): boolean => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return false;

  if (type === 'anime') {
    anime.publishStatus = 'scheduled';
    anime.scheduledPublishAt = newDateTimeIso;
    saveActiveDatabase(db);
    return true;
  } else if (type === 'episode' && episodeId) {
    const ep = anime.episodes?.find((e) => e.id === episodeId);
    if (ep) {
      ep.publishStatus = 'scheduled';
      ep.scheduledPublishAt = newDateTimeIso;
      saveActiveDatabase(db);
      return true;
    }
  }
  return false;
};

// =========================================================================
// REUPLOADER HUB & AUTO-SCHEDULE GENERATORS
// =========================================================================

// Day name to JS Day index (0 = Sunday, 1 = Monday, ...)
const DAY_MAP: Record<ReleaseDay, number> = {
  Minggu: 0,
  Senin: 1,
  Selasa: 2,
  Rabu: 3,
  Kamis: 4,
  Jumat: 5,
  Sabtu: 6,
};

// Calculate next upcoming date and time for an anime release
export const calculateNextAiringDateTime = (
  releaseDay?: ReleaseDay,
  releaseTime?: string
): string => {
  const now = new Date();
  const targetDayIndex = releaseDay ? DAY_MAP[releaseDay] ?? 6 : 6;
  const currentDayIndex = now.getDay();

  let daysUntil = (targetDayIndex - currentDayIndex + 7) % 7;
  if (daysUntil === 0) {
    daysUntil = 7; // next week
  }

  const targetDate = new Date();
  targetDate.setDate(now.getDate() + daysUntil);

  // Parse time e.g. "22:30 WIB"
  let hours = 22;
  let minutes = 0;
  if (releaseTime) {
    const match = releaseTime.match(/(\d{1,2}):(\d{2})/);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
    }
  }

  targetDate.setHours(hours, minutes, 0, 0);
  return targetDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
};

// Auto-Schedule Next Episode for Ongoing Anime (1-Click Reuploader Feature)
export const autoScheduleNextEpisode = (
  animeId: string,
  customVideoUrl?: string
): { success: boolean; episode?: Episode; message: string } => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return { success: false, message: 'Anime tidak ditemukan.' };

  const existingEpisodes = anime.episodes || [];
  const nextEpNum =
    existingEpisodes.length > 0
      ? Math.max(...existingEpisodes.map((e) => e.episodeNumber)) + 1
      : 1;

  const nextDateTime = calculateNextAiringDateTime(
    anime.releaseDay,
    anime.releaseTime
  );

  const videoUrl =
    customVideoUrl ||
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  const newEpisode: Episode = {
    id: `${anime.id}-ep-${nextEpNum}`,
    episodeNumber: nextEpNum,
    title: `${anime.title} Episode ${nextEpNum} Subtitle Indonesia`,
    slug: `${anime.slug || anime.id}-episode-${nextEpNum}`,
    releasedAt: nextDateTime.split('T')[0],
    duration: '24:00',
    thumbnailUrl: anime.banner || anime.poster,
    publishStatus: 'scheduled',
    scheduledPublishAt: nextDateTime,
    servers: [
      {
        id: `srv-1`,
        name: 'Server 1 (Fast CDN - 1080p)',
        type: 'mp4',
        url: videoUrl,
        quality: '1080p',
      },
      {
        id: `srv-2`,
        name: 'Server 2 (Direct MP4 - 720p)',
        type: 'mp4',
        url: videoUrl,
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
    ],
  };

  anime.episodes.push(newEpisode);
  anime.episodes.sort((a, b) => a.episodeNumber - b.episodeNumber);
  saveActiveDatabase(db);

  return {
    success: true,
    episode: newEpisode,
    message: `Episode ${nextEpNum} berhasil dijadwalkan otomatis untuk tayang pada ${nextDateTime.replace(
      'T',
      ' '
    )} WIB!`,
  };
};

// Reuploader Bulk Parse & Schedule
export const bulkScheduleBatchEpisodes = (
  animeId: string,
  bulkText: string
): { success: boolean; count: number; message: string } => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return { success: false, count: 0, message: 'Anime tidak ditemukan.' };

  const lines = bulkText.split('\n').filter((l) => l.trim().length > 0);
  let addedCount = 0;

  lines.forEach((line) => {
    // Expected format: EpisodeNumber | VideoStreamURL | DownloadDriveURL (optional)
    const parts = line.split('|').map((p) => p.trim());
    if (parts.length >= 2) {
      const epNum = parseInt(parts[0].replace(/\D/g, ''), 10);
      const videoUrl = parts[1];
      const driveUrl = parts[2] || '#';

      if (!isNaN(epNum) && videoUrl) {
        const nextDateTime = calculateNextAiringDateTime(
          anime.releaseDay,
          anime.releaseTime
        );

        const newEp: Episode = {
          id: `${anime.id}-ep-${epNum}`,
          episodeNumber: epNum,
          title: `${anime.title} Episode ${epNum} Subtitle Indonesia`,
          slug: `${anime.slug || anime.id}-episode-${epNum}`,
          releasedAt: nextDateTime.split('T')[0],
          duration: '24:00',
          thumbnailUrl: anime.banner || anime.poster,
          publishStatus: 'scheduled',
          scheduledPublishAt: nextDateTime,
          servers: [
            {
              id: 'srv-1',
              name: 'Server 1 (Fast CDN - 1080p)',
              type: 'mp4',
              url: videoUrl,
              quality: '1080p',
            },
          ],
          downloads: [
            {
              quality: '1080p',
              size: '350 MB',
              servers: [
                { name: 'Google Drive', url: driveUrl },
                { name: 'Acefile', url: '#' },
              ],
            },
          ],
        };

        // If episode number exists, update, else push
        const existingIdx = anime.episodes.findIndex((e) => e.episodeNumber === epNum);
        if (existingIdx >= 0) {
          anime.episodes[existingIdx] = newEp;
        } else {
          anime.episodes.push(newEp);
        }
        addedCount++;
      }
    }
  });

  anime.episodes.sort((a, b) => a.episodeNumber - b.episodeNumber);
  saveActiveDatabase(db);

  return {
    success: true,
    count: addedCount,
    message: `Berhasil menjadwalkan ${addedCount} episode secara massal!`,
  };
};

// Fetch currently airing anime season radar from Jikan API
export const fetchSeasonalAiringRadar = async (): Promise<any[]> => {
  try {
    const res = await fetch('https://api.jikan.moe/v4/seasons/now?limit=15&sfw=true');
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (e) {
    console.error('Failed to fetch seasonal airing radar:', e);
    return [];
  }
};

// =========================================================================
// CMS ADMIN CRUD OPERATIONS
// =========================================================================

// 1. Create Anime
export const createAnime = (newAnime: Anime): Anime => {
  const db = getActiveDatabase();
  const id = newAnime.id || `anime-${Date.now()}`;
  const slug =
    newAnime.slug ||
    newAnime.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-') + '-sub-indo';

  const entry: Anime = {
    ...newAnime,
    id,
    slug,
    publishStatus: newAnime.publishStatus || 'published',
    scheduledPublishAt: newAnime.scheduledPublishAt,
    episodes: newAnime.episodes || [],
  };

  db.unshift(entry);
  saveActiveDatabase(db);
  return entry;
};

// 2. Update Anime
export const updateAnime = (
  id: string,
  updatedFields: Partial<Anime>
): Anime | null => {
  const db = getActiveDatabase();
  const index = db.findIndex((a) => a.id === id);
  if (index === -1) return null;

  const existing = db[index];
  const updated: Anime = {
    ...existing,
    ...updatedFields,
    id: existing.id,
  };

  db[index] = updated;
  saveActiveDatabase(db);
  return updated;
};

// 3. Delete Anime
export const deleteAnime = (id: string): boolean => {
  const db = getActiveDatabase();
  const filtered = db.filter((a) => a.id !== id);
  if (filtered.length === db.length) return false;
  saveActiveDatabase(filtered);
  return true;
};

// 4. Create Episode
export const createEpisode = (
  animeId: string,
  newEpisode: Episode
): Episode | null => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return null;

  const epId = newEpisode.id || `${animeId}-ep-${newEpisode.episodeNumber}`;
  const epSlug =
    newEpisode.slug || `${anime.slug}-episode-${newEpisode.episodeNumber}`;

  const episodeEntry: Episode = {
    ...newEpisode,
    id: epId,
    slug: epSlug,
    publishStatus: newEpisode.publishStatus || 'published',
    scheduledPublishAt: newEpisode.scheduledPublishAt,
  };

  anime.episodes.push(episodeEntry);
  anime.episodes.sort((a, b) => a.episodeNumber - b.episodeNumber);
  anime.currentEpisode = Math.max(
    anime.currentEpisode || 1,
    newEpisode.episodeNumber
  );
  anime.totalEpisodes = Math.max(
    typeof anime.totalEpisodes === 'number' ? anime.totalEpisodes : 0,
    anime.episodes.length
  );

  saveActiveDatabase(db);
  return episodeEntry;
};

// 5. Update Episode
export const updateEpisode = (
  animeId: string,
  episodeId: string,
  updatedFields: Partial<Episode>
): boolean => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return false;

  const epIndex = anime.episodes.findIndex((ep) => ep.id === episodeId);
  if (epIndex === -1) return false;

  anime.episodes[epIndex] = {
    ...anime.episodes[epIndex],
    ...updatedFields,
  };

  saveActiveDatabase(db);
  return true;
};

// 6. Delete Episode
export const deleteEpisode = (animeId: string, episodeId: string): boolean => {
  const db = getActiveDatabase();
  const anime = db.find((a) => a.id === animeId);
  if (!anime) return false;

  const initialCount = anime.episodes.length;
  anime.episodes = anime.episodes.filter((ep) => ep.id !== episodeId);
  if (anime.episodes.length === initialCount) return false;

  anime.totalEpisodes = anime.episodes.length;
  anime.currentEpisode =
    anime.episodes.length > 0
      ? anime.episodes[anime.episodes.length - 1].episodeNumber
      : 0;

  saveActiveDatabase(db);
  return true;
};

// 7. Announcement Ticker
export const getAnnouncementText = (): string => {
  return (
    localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENT) ||
    '🔥 Solo Leveling Episode 12 Sub Indo • One Piece Episode 1118 • DanDaDan Episode 8 • Jadwal Tayang Musim Ini Tersedia!'
  );
};

export const saveAnnouncementText = (text: string): void => {
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENT, text);
  window.dispatchEvent(new Event('animepedia_announcement_updated'));
};

// 8. Export & Import Database Backup (JSON)
export const exportDatabaseJSON = (): string => {
  const db = getActiveDatabase();
  return JSON.stringify(db, null, 2);
};

export const importDatabaseJSON = (
  jsonString: string
): { success: boolean; count?: number; error?: string } => {
  try {
    const parsed = JSON.parse(jsonString);
    if (Array.isArray(parsed) && parsed.length > 0) {
      saveActiveDatabase(parsed);
      return { success: true, count: parsed.length };
    }
    return {
      success: false,
      error: 'Format file JSON tidak valid (harus berupa array anime).',
    };
  } catch (e: any) {
    return { success: false, error: e.message || 'Gagal memproses file JSON.' };
  }
};

export const resetDatabaseToDefault = (): void => {
  localStorage.removeItem(STORAGE_KEYS.CUSTOM_DB);
  window.dispatchEvent(new Event('animepedia_db_updated'));
};

// 9. Online MAL / Jikan Importer helper
export async function searchAndFetchMALAnime(query: string): Promise<any> {
  try {
    const res = await fetch(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
        query
      )}&limit=5&sfw=true`
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (e) {
    console.error('Error fetching MAL anime:', e);
    return [];
  }
}
