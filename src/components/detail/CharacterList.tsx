import React from 'react';
import { Users, Mic } from 'lucide-react';
import { Character } from '../../types/anime';

interface CharacterListProps {
  characters?: Character[];
}

export const CharacterList: React.FC<CharacterListProps> = ({ characters }) => {
  if (!characters || characters.length === 0) return null;

  return (
    <div className="bg-dark-surface/90 border border-dark-border rounded-2xl p-5 lg:p-6 shadow-xl my-8">
      <div className="flex items-center gap-2 pb-4 mb-5 border-b border-dark-border">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
          <Users className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white tracking-wide">
            Karakter & Pengisi Suara (Seiyuu)
          </h3>
          <p className="text-[11px] text-gray-400">Pemeran utama & pendukung</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {characters.map((char) => (
          <div
            key={char.name}
            className="flex items-center gap-3 p-3 rounded-xl bg-dark-card border border-dark-border/80"
          >
            <img
              src={char.imageUrl}
              alt={char.name}
              className="w-12 h-12 rounded-xl object-cover shrink-0 border border-dark-border"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-gray-200 truncate">{char.name}</h4>
              <span className="text-[10px] font-semibold text-brand-400 bg-brand-600/10 px-1.5 py-0.5 rounded border border-brand-500/20">
                {char.role} Character
              </span>
              <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-1">
                <Mic className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="truncate">{char.voiceActor.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
