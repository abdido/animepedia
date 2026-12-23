import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  PlayCircle,
  Calendar,
  MessageSquare,
  HardDriveDownload,
  LogOut,
  ExternalLink,
  Shield,
  Menu,
  X,
  Sparkles,
  PlusCircle,
  Megaphone,
  Clock,
  Zap,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { getScheduledQueue } from '../../services/animeService';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  title,
  subtitle,
  actionButton,
}) => {
  const { isAdminAuthenticated, logoutAdmin } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scheduledCount, setScheduledCount] = useState(0);

  useEffect(() => {
    setScheduledCount(getScheduledQueue().length);
    const handleUpdate = () => setScheduledCount(getScheduledQueue().length);
    window.addEventListener('animepedia_db_updated', handleUpdate);
    return () => window.removeEventListener('animepedia_db_updated', handleUpdate);
  }, []);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { label: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Kelola Anime', path: '/admin/anime', icon: Film },
    {
      label: 'Penjadwalan Rilis',
      path: '/admin/scheduled',
      icon: Clock,
      badge: scheduledCount > 0 ? scheduledCount : undefined,
    },
    { label: 'Pusat Reuploader', path: '/admin/reuploader', icon: Zap },
    { label: 'Jadwal Rilis', path: '/admin/jadwal', icon: Calendar },
    { label: 'Moderasi Komentar', path: '/admin/comments', icon: MessageSquare },
    { label: 'Backup & Database', path: '/admin/backup', icon: HardDriveDownload },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-dark-surface border-b border-dark-border z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-rose-500 flex items-center justify-center text-white">
            <Shield className="w-4 h-4" />
          </div>
          <span className="text-sm font-black text-white">
            ANIMEPEDIA <span className="text-brand-500">STUDIO CMS</span>
          </span>
        </div>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-lg bg-dark-card border border-dark-border text-gray-300"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-dark-surface border-r border-dark-border flex flex-col justify-between p-4 z-40 transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Logo & Badge */}
          <div className="flex items-center gap-3 px-2 py-4 mb-4 border-b border-dark-border/60">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-rose-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(244,63,94,0.6)]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white tracking-wide">
                ANIMEPEDIA<span className="text-brand-500"> CMS</span>
              </h2>
              <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider bg-brand-600/20 text-brand-400 px-1.5 py-0.5 rounded border border-brand-500/30">
                Admin Studio v1.0
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)]'
                      : 'text-gray-300 hover:bg-dark-hover hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-cyan-500 text-black">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-2 pt-4 border-t border-dark-border/60">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold text-gray-300 hover:bg-dark-hover hover:text-white border border-dark-border transition-all"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span>Lihat Website Live</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">↗</span>
          </Link>

          <button
            onClick={() => {
              logoutAdmin();
              navigate('/admin/login');
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 border border-rose-500/20 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="p-6 pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>

          {actionButton && <div>{actionButton}</div>}
        </header>

        {/* Page Content */}
        <div className="p-6 flex-1">{children}</div>
      </main>
    </div>
  );
};
