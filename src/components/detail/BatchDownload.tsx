import React, { useState } from 'react';
import { Package, Download, ExternalLink, Check } from 'lucide-react';
import { BatchDownload as BatchDownloadType } from '../../types/anime';

interface BatchDownloadProps {
  animeTitle: string;
  batchDownloads?: BatchDownloadType[];
}

export const BatchDownloadSection: React.FC<BatchDownloadProps> = ({
  animeTitle,
  batchDownloads,
}) => {
  const [toast, setToast] = useState<string | null>(null);

  if (!batchDownloads || batchDownloads.length === 0) return null;

  const handleDownload = (serverName: string, quality: string) => {
    setToast(`Mempersiapkan link batch ${quality} via ${serverName}...`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-2xl p-5 lg:p-6 shadow-xl my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              Batch Download (Semua Episode)
            </h3>
            <p className="text-[11px] text-gray-400">
              Download sekaligus seluruh episode {animeTitle} dalam 1 file ZIP/RAR
            </p>
          </div>
        </div>

        <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 self-start sm:self-auto">
          Paket Hemat Kuota
        </span>
      </div>

      {toast && (
        <div className="mb-4 p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="space-y-3">
        {batchDownloads.map((batch) => (
          <div
            key={batch.quality}
            className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 rounded-xl bg-dark-card border border-dark-border/80 hover:border-emerald-500/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-black px-2.5 py-1 rounded-md">
                {batch.quality} HD
              </span>
              <span className="text-xs text-gray-300 font-semibold">
                Ukuran Total: ~{batch.size}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {batch.servers.map((srv) => (
                <button
                  key={srv.name}
                  onClick={() => handleDownload(srv.name, batch.quality)}
                  className="px-3 py-1.5 rounded-lg bg-dark-surface hover:bg-emerald-600 hover:text-white text-gray-300 border border-dark-border text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                  <span>{srv.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
