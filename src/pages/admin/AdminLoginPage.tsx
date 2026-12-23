import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, KeyRound, ArrowLeft, Lock, Sparkles, Check } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminLoginPage: React.FC = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const { loginAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(pin)) {
      navigate('/admin');
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  const handleDemoLogin = () => {
    loginAdmin('admin123');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-dark-surface border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6 backdrop-blur-2xl">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-rose-500 to-amber-500 flex items-center justify-center text-white mx-auto shadow-[0_0_30px_rgba(244,63,94,0.7)]">
            <Shield className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            ANIMEPEDIA <span className="text-brand-500">STUDIO CMS</span>
          </h1>
          <p className="text-xs text-gray-400">
            Masuk ke panel manajemen konten streaming anime
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5 flex items-center justify-between">
              <span>PIN / Sandi Master Admin</span>
              <span className="text-[11px] text-brand-400 font-mono">PIN: admin123</span>
            </label>
            <div className="relative">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Ketik PIN akses (admin123)..."
                className={`w-full bg-dark-card text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-3 rounded-xl border focus:outline-none transition-all ${
                  error
                    ? 'border-rose-500 ring-1 ring-rose-500'
                    : 'border-white/10 focus:border-brand-500 focus:ring-1 focus:ring-brand-500'
                }`}
              />
              <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            {error && (
              <span className="text-[11px] text-rose-400 font-semibold mt-1.5 block">
                PIN salah. Gunakan default: <b>admin123</b> atau <b>123456</b>
              </span>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-500 hover:to-rose-500 text-white font-extrabold text-xs rounded-xl shadow-[0_0_20px_rgba(244,63,94,0.6)] transition-all hover:scale-[1.02] active:scale-95"
          >
            Masuk ke Admin Studio
          </button>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Masuk Langsung (Demo Admin)</span>
          </button>
        </form>

        {/* Footer Link */}
        <div className="pt-4 border-t border-white/5 text-center">
          <Link
            to="/"
            className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Nonton Anime</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
