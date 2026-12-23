import React, { useState } from 'react';
import {
  HardDriveDownload,
  Upload,
  RotateCcw,
  Check,
  AlertCircle,
  FileJson,
  Download,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  exportDatabaseJSON,
  importDatabaseJSON,
  resetDatabaseToDefault,
  getAllAnime,
} from '../../services/animeService';

export const AdminBackupPage: React.FC = () => {
  const [jsonInput, setJsonInput] = useState('');
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleExport = () => {
    const jsonStr = exportDatabaseJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `animepedia-database-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setMessage({
      type: 'success',
      text: 'Database JSON berhasil diunduh ke komputer Anda!',
    });
  };

  const handleImport = () => {
    if (!jsonInput.trim()) {
      setMessage({ type: 'error', text: 'Silakan tempel kode JSON database terlebih dahulu.' });
      return;
    }

    const result = importDatabaseJSON(jsonInput.trim());
    if (result.success) {
      setMessage({
        type: 'success',
        text: `Berhasil mengimpor ${result.count} data anime ke sistem!`,
      });
      setJsonInput('');
    } else {
      setMessage({ type: 'error', text: result.error || 'Gagal memproses data JSON.' });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setJsonInput(content);
      const result = importDatabaseJSON(content);
      if (result.success) {
        setMessage({
          type: 'success',
          text: `File "${file.name}" berhasil diimpor (${result.count} anime)!`,
        });
      } else {
        setMessage({ type: 'error', text: result.error || 'Gagal memproses file.' });
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin mereset database ke data awal bawaan sistem? Semua perubahan kustom akan diganti kembali ke default.'
      )
    ) {
      resetDatabaseToDefault();
      setMessage({
        type: 'success',
        text: 'Database berhasil direset kembali ke konfigurasi awal bawaan AnimePedia!',
      });
    }
  };

  const currentCount = getAllAnime().length;

  return (
    <AdminLayout
      title="Backup & Restore Database"
      subtitle="Cadangkan, pulihkan, atau impor katalog anime dalam format standar JSON"
    >
      <div className="space-y-6 max-w-4xl">
        {/* Status Message */}
        {message && (
          <div
            className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2 animate-in fade-in ${
              message.type === 'success'
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-500/20 border-rose-500/40 text-rose-300'
            }`}
          >
            {message.type === 'success' ? (
              <Check className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Export Box */}
        <div className="p-6 rounded-2xl bg-dark-surface border border-dark-border shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Export / Cadangkan Database (JSON)
              </h3>
              <p className="text-xs text-gray-400">
                Unduh seluruh katalog anime ({currentCount} judul) dalam berkas tunggal JSON
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            Berkas JSON ini berisi seluruh data judul anime, sinopsis, poster, daftar episode, server pemutar (MP4/HLS/Embed), dan tautan unduhan.
          </p>

          <button
            onClick={handleExport}
            className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download animepedia-database.json</span>
          </button>
        </div>

        {/* Import Box */}
        <div className="p-6 rounded-2xl bg-dark-surface border border-dark-border shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Import / Pulihkan Database dari Berkas JSON
              </h3>
              <p className="text-xs text-gray-400">
                Unggah file JSON atau tempel kode JSON di bawah
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 mb-2">
              Pilih Berkas JSON dari Perangkat:
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-brand-600 file:text-white hover:file:bg-brand-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              Atau Tempel (Paste) Konten JSON:
            </label>
            <textarea
              rows={5}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="[ { &quot;id&quot;: &quot;solo-leveling&quot;, &quot;title&quot;: &quot;...&quot; } ]"
              className="w-full bg-dark-card text-xs text-gray-200 font-mono p-3 rounded-xl border border-dark-border focus:outline-none focus:border-brand-500"
            />
          </div>

          <button
            onClick={handleImport}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-2 shadow-glow-red transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Impor & Timpa Database Sekarang</span>
          </button>
        </div>

        {/* Reset Box */}
        <div className="p-6 rounded-2xl bg-dark-surface border border-rose-500/20 shadow-xl space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Reset Database ke Data Default
              </h3>
              <p className="text-xs text-gray-400">
                Kembalikan katalog ke 24+ anime awal bawaan AnimePedia
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            Tindakan ini akan menghapus data kustom lokal dan mengembalikan data anime asli (One Piece, Solo Leveling, JJK, Frieren, Demon Slayer, dll).
          </p>

          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold transition-all"
          >
            Reset Database ke Default
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};
