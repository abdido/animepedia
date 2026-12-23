export type AnimeStatus = 'Ongoing' | 'Completed';
export type AnimeType = 'TV' | 'Movie' | 'OVA' | 'ONA' | 'Special';
export type AnimeSeason = 'Winter' | 'Spring' | 'Summer' | 'Fall';
export type ReleaseDay = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
export type PublishStatus = 'published' | 'draft' | 'scheduled';

export interface VideoServer {
  id: string;
  name: string;
  type: 'mp4' | 'hls' | 'embed';
  url: string;
  quality?: '360p' | '480p' | '720p' | '1080p' | 'Auto';
}

export interface DownloadLink {
  quality: '360p' | '480p' | '720p' | '1080p';
  size: string;
  servers: {
    name: string;
    url: string;
  }[];
}

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  slug: string;
  releasedAt: string;
  thumbnailUrl?: string;
  duration?: string;
  servers: VideoServer[];
  downloads: DownloadLink[];
  publishStatus?: PublishStatus;
  scheduledPublishAt?: string; // ISO format e.g. "2026-08-30T22:30:00"
}

export interface Character {
  name: string;
  role: 'Main' | 'Supporting';
  imageUrl: string;
  voiceActor: {
    name: string;
    language: string;
    imageUrl?: string;
  };
}

export interface BatchDownload {
  quality: '360p' | '480p' | '720p' | '1080p';
  size: string;
  servers: {
    name: string;
    url: string;
  }[];
}

export interface Anime {
  id: string;
  slug: string;
  title: string;
  japaneseTitle?: string;
  englishTitle?: string;
  synopsis: string;
  poster: string;
  banner?: string;
  trailerYoutubeId?: string;
  score: number;
  scoredBy?: string;
  rank?: number;
  popularity?: number;
  status: AnimeStatus;
  type: AnimeType;
  totalEpisodes: number | string;
  currentEpisode?: number;
  duration: string;
  releaseDay?: ReleaseDay;
  releaseTime?: string; // e.g. "19:00 WIB"
  season?: AnimeSeason;
  year: number;
  studio: string;
  producers?: string[];
  genres: string[];
  episodes: Episode[];
  batchDownloads?: BatchDownload[];
  characters?: Character[];
  recommendedIds?: string[];
  featured?: boolean;
  publishStatus?: PublishStatus;
  scheduledPublishAt?: string; // ISO format e.g. "2026-08-30T22:30:00"
}

export interface ScheduledQueueItem {
  id: string;
  type: 'anime' | 'episode';
  animeId: string;
  animeTitle: string;
  episodeId?: string;
  episodeNumber?: number;
  episodeTitle?: string;
  poster: string;
  scheduledPublishAt: string; // ISO timestamp
  createdAt: string;
}

export interface WatchHistoryItem {
  animeId: string;
  animeTitle: string;
  animePoster: string;
  episodeId: string;
  episodeNumber: number;
  episodeTitle: string;
  progressSeconds: number;
  durationSeconds: number;
  watchedAt: number; // timestamp
  totalEpisodes: number | string;
}

export interface BookmarkItem {
  animeId: string;
  animeTitle: string;
  animePoster: string;
  animeStatus: AnimeStatus;
  animeScore: number;
  genres: string[];
  totalEpisodes: number | string;
  addedAt: number;
  category: 'watching' | 'plan_to_watch' | 'completed';
}

export interface Comment {
  id: string;
  animeId: string;
  episodeId?: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
  isSpoiler?: boolean;
  replies?: Comment[];
}
