import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Compass, History, Bookmark } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { bookmarks, history } = useApp();

  const navItems = [
    { label: 'Beranda', path: '/', icon: Home },
    { label: 'Jadwal', path: '/jadwal', icon: Calendar },
    { label: 'Jelajah', path: '/browse', icon: Compass },
    {
      label: 'Riwayat',
      path: '/riwayat',
      icon: History,
      badge: history.length > 0 ? (history.length > 9 ? '9+' : history.length) : undefined,
    },
    {
      label: 'Bookmark',
      path: '/bookmark',
      icon: Bookmark,
      badge: bookmarks.length > 0 ? (bookmarks.length > 9 ? '9+' : bookmarks.length) : undefined,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-dark-surface/95 backdrop-blur-lg border-t border-dark-border py-1.5 px-2 safe-area-bottom shadow-2xl">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                isActive ? 'text-brand-500 font-bold' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-brand-600 text-white text-[9px] font-bold px-1 rounded-full min-w-[14px] text-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
