import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, ShieldCheck, Heart, Send, MessageSquare, Flame, Shield } from 'lucide-react';
import { GENRE_LIST } from '../../data/genres';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-surface border-t border-dark-border mt-16 pt-12 pb-24 md:pb-12 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-red">
                <PlayCircle className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-white">
                  ANIME<span className="text-brand-500">PEDIA</span>
                </span>
                <span className="text-[10px] text-gray-400 -mt-1">
                  Nonton Anime Sub Indo Terlengkap
                </span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed text-xs">
              AnimePedia adalah platform streaming nonton anime subtitle Indonesia gratis dengan update harian tercepat, kualitas jernih hingga 1080p, dan server unduhan batch terlengkap.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#telegram"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600/20 text-sky-400 border border-sky-500/30 hover:bg-sky-600 hover:text-white transition-all text-xs font-semibold"
              >
                <Send className="w-3.5 h-3.5" />
                Telegram
              </a>
              <a
                href="#discord"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all text-xs font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Discord
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-brand-600 rounded-full"></span>
              Navigasi Cepat
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors">
                  Beranda AnimePedia
                </Link>
              </li>
              <li>
                <Link to="/browse?status=Ongoing" className="hover:text-brand-400 transition-colors">
                  Anime Sedang Tayang (Ongoing)
                </Link>
              </li>
              <li>
                <Link to="/browse?status=Completed" className="hover:text-brand-400 transition-colors">
                  Anime Tamat (Complete Series)
                </Link>
              </li>
              <li>
                <Link to="/jadwal" className="hover:text-brand-400 transition-colors">
                  Jadwal Rilis Mingguan
                </Link>
              </li>
              <li>
                <Link to="/anime-list" className="hover:text-brand-400 transition-colors">
                  Daftar Anime A - Z
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-brand-400 hover:underline font-bold flex items-center gap-1 mt-3">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Studio CMS</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Genre Tags */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-brand-600 rounded-full"></span>
              Genre Populer
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {GENRE_LIST.map((g) => (
                <Link
                  key={g.id}
                  to={`/browse?genre=${g.id}`}
                  className="px-2.5 py-1 rounded-md bg-dark-card hover:bg-brand-600/20 hover:text-brand-400 hover:border-brand-500/40 border border-dark-border text-gray-300 transition-all text-[11px]"
                >
                  {g.name}
                </Link>
              ))}
            </div>

            <div className="mt-6 p-3 rounded-xl bg-dark-card border border-dark-border">
              <div className="flex items-center gap-2 text-white font-semibold text-xs mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Disclaimer / Penafian Hak Cipta</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-normal">
                AnimePedia tidak menyimpan file video di server hosting sendiri. Semua konten video yang ditampilkan tertaut dan disediakan oleh pihak ketiga non-afiliasi (seperti Google Drive, Mega, dsb).
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>
            © 2026 <span className="text-white font-semibold">AnimePedia</span>. Dibuat dengan <Heart className="w-3 h-3 text-brand-500 inline fill-brand-500" /> untuk seluruh wibu dan pencinta anime Indonesia.
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <Link to="/admin" className="text-brand-400 hover:underline font-bold">
              Panel Admin CMS
            </Link>
            <span>•</span>
            <Link to="/browse" className="hover:text-gray-300">Privacy Policy</Link>
            <span>•</span>
            <Link to="/browse" className="hover:text-gray-300">DMCA Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
