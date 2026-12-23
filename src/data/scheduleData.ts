import { ANIME_DATABASE } from './animeData';
import { ReleaseDay } from '../types/anime';

export interface ScheduleDayGroup {
  day: ReleaseDay;
  label: string;
  animes: {
    id: string;
    slug: string;
    title: string;
    poster: string;
    releaseTime: string;
    currentEpisode: number;
    score: number;
    genres: string[];
    type: string;
  }[];
}

export const SCHEDULE_DAYS: ReleaseDay[] = [
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
  'Minggu',
];

export function getScheduleByDay(): ScheduleDayGroup[] {
  return SCHEDULE_DAYS.map((day) => {
    const matchedAnimes = ANIME_DATABASE.filter(
      (anime) => anime.releaseDay === day
    ).map((anime) => ({
      id: anime.id,
      slug: anime.slug,
      title: anime.title,
      poster: anime.poster,
      releaseTime: anime.releaseTime || '20:00 WIB',
      currentEpisode: anime.currentEpisode || 1,
      score: anime.score,
      genres: anime.genres,
      type: anime.type,
    }));

    return {
      day,
      label: `Hari ${day}`,
      animes: matchedAnimes,
    };
  });
}
