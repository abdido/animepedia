import React from 'react';
import { Server, Zap, ShieldAlert } from 'lucide-react';
import { VideoServer } from '../../types/anime';

interface ServerSelectorProps {
  servers: VideoServer[];
  selectedServer: VideoServer;
  onSelectServer: (server: VideoServer) => void;
}

export const ServerSelector: React.FC<ServerSelectorProps> = ({
  servers,
  selectedServer,
  onSelectServer,
}) => {
  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-xl p-4 my-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-dark-border">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Server className="w-4 h-4 text-brand-500" />
          <span>Pilih Server Streaming</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>Ganti server jika video lambat / macet / error</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {servers.map((server) => {
          const isSelected = server.id === selectedServer.id;

          return (
            <button
              key={server.id}
              onClick={() => onSelectServer(server)}
              className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-brand-600 text-white border-brand-500 shadow-glow-red'
                  : 'bg-dark-card text-gray-300 hover:text-white hover:bg-dark-hover border-dark-border'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Zap
                  className={`w-3.5 h-3.5 ${
                    isSelected ? 'text-amber-300' : 'text-brand-500'
                  }`}
                />
                <span className="truncate">{server.name}</span>
              </div>
              <span
                className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                  isSelected
                    ? 'bg-black/30 text-white'
                    : 'bg-dark-surface text-cyan-400'
                }`}
              >
                {server.quality || 'HD'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
