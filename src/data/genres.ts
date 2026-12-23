export interface GenreItem {
  id: string;
  name: string;
  count?: number;
  description?: string;
  icon?: string;
}

export const GENRE_LIST: GenreItem[] = [
  { id: 'action', name: 'Action', description: 'Pertarungan seru, baku hantam, dan aksi intens' },
  { id: 'adventure', name: 'Adventure', description: 'Petualangan menjelajahi dunia luas yang penuh misteri' },
  { id: 'comedy', name: 'Comedy', description: 'Cerita lucu dan humor pengocok perut' },
  { id: 'drama', name: 'Drama', description: 'Kisah emosional, konflik mendalam, dan intrik karakter' },
  { id: 'fantasy', name: 'Fantasy', description: 'Dunia sihir, monster, kerajaan magis, dan kekuatan gaib' },
  { id: 'isekai', name: 'Isekai', description: 'Terlempar atau bereinkarnasi ke dunia lain yang fantastis' },
  { id: 'romance', name: 'Romance', description: 'Kisah cinta manis, drama asmara, dan romansa remaja' },
  { id: 'sci-fi', name: 'Sci-Fi', description: 'Teknologi masa depan, luar angkasa, robot, dan mecha' },
  { id: 'slice-of-life', name: 'Slice of Life', description: 'Kehidupan sehari-hari yang santai, hangat, dan menenangkan' },
  { id: 'supernatural', name: 'Supernatural', description: 'Kekuatan supranatural, hantu, siluman, dan iblis' },
  { id: 'mystery', name: 'Mystery', description: 'Teka-teki kriminal, investigasi, dan misteri tersembunyi' },
  { id: 'shounen', name: 'Shounen', description: 'Perjalanan perjuangan, persahabatan, dan pantang menyerah' },
  { id: 'seinen', name: 'Seinen', description: 'Tema dewasa, psikologis, dan realitas gelap' },
  { id: 'sports', name: 'Sports', description: 'Kompetisi olahraga, dedikasi tim, dan semangat bertanding' },
  { id: 'psychological', name: 'Psychological', description: 'Permainan pikiran, misteri kejiwaan, dan taktik cerdas' },
  { id: 'horror', name: 'Horror', description: 'Suasana mencekam, teror menakutkan, dan ketegangan mencekam' },
  { id: 'magic', name: 'Magic', description: 'Mantra, penyihir, dan akademi ilmu sihir' },
  { id: 'school', name: 'School', description: 'Kehidupan sekolah, klub ekstrakurikuler, dan masa muda' },
  { id: 'mecha', name: 'Mecha', description: 'Pertarungan robot raksasa dan teknologi futuristik' },
  { id: 'music', name: 'Music', description: 'Musik, band, konser idol, dan harmoni melodi' },
  { id: 'historical', name: 'Historical', description: 'Era samurai, sejarah kuno, dan peradaban masa lalu' },
  { id: 'ecchi', name: 'Ecchi', description: 'Komedi romantis dengan unsur fanservice' },
  { id: 'super-power', name: 'Super Power', description: 'Pahlawan dengan kekuatan khusus di luar nalar manusia' },
  { id: 'military', name: 'Military', description: 'Strategi perang, tentara, dan persenjataan tempur' },
];
