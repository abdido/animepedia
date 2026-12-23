import React, { useState } from 'react';
import { Download, HardDrive, Check, ExternalLink, Sparkles } from 'lucide-react';
import { DownloadLink } from '../../types/anime';

interface DownloadBoxProps {
  episodeTitle: string;
  downloads: DownloadLink[];
}

export const DownloadBox: React.FC<DownloadBoxProps> = ({ episodeTitle, downloads }) => {
  const [downloadSuccessToast, setDownloadSuccessToast] = useState<string | null>(null);

  const handleDownloadClick = (serverName: string, quality: string) => {
    setDownloadSuccessToast(`Mengunduh file ${quality} via ${serverName}...`);
    setTimeout(() => {
      setDownloadSuccessToast(null);
    }, 3000);
  };

  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-xl p-5 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
            <Download className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              Download {episodeTitle}
            </h3>
            <p className="text-[11px] text-gray-400">
              Format MP4 / MKV Subtitle Indonesia (Hardsub)
            </p>
          </div>
        </div>

        <span className="text-[11px] text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20 self-start sm:self-auto">
          Resolusi 360p - 1080p HD
        </span>
      </div>

      {/* Toast Notification */}
      {downloadSuccessToast && (
        <div className="mb-4 p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4" />
          <span>{downloadSuccessToast}</span>
        </div>
      )}

      {/* Download Rows per Quality */}
      <div className="space-y-3">
        {downloads.map((item) => (
          <div
            key={item.quality}
            className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3 rounded-lg bg-dark-card border border-dark-border/80 hover:border-brand-500/30 transition-colors"
          >
            {/* Quality & Size */}
            <div className="flex items-center gap-2.5">
              <span className="bg-brand-600/30 text-brand-400 border border-brand-500/40 text-xs font-black px-2 py-0.5 rounded">
                {item.quality}
              </span>
              <span className="text-xs text-gray-300 font-medium">
                MP4 ({item.size})
              </span>
            </div>

            {/* Server Links */}
            <div className="flex flex-wrap items-center gap-1.5">
              {item.servers.map((srv) => (
                <button
                  key={srv.name}
                  onClick={() => handleDownloadClick(srv.name, item.quality)}
                  className="px-2.5 py-1 rounded-md bg-dark-surface hover:bg-brand-600 hover:text-white text-gray-300 border border-dark-border text-[11px] font-semibold flex items-center gap-1 transition-all"
                >
                  <span>{srv.name}</span>
                  <ExternalLink className="w-3 h-3 text-gray-500 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
