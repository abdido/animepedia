import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  viewAllLink?: string;
  viewAllText?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  icon,
  viewAllLink,
  viewAllText = 'Lihat Semua',
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between mb-5 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-brand-600 rounded-full shadow-glow-red"></div>
        {icon && <span className="text-brand-500">{icon}</span>}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white tracking-wide flex items-center gap-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs md:text-sm text-gray-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {viewAllLink && (
        <Link
          to={viewAllLink}
          className="text-xs md:text-sm font-medium text-brand-400 hover:text-brand-300 flex items-center gap-1 group py-1 px-2.5 rounded-lg bg-dark-card hover:bg-dark-hover border border-dark-border transition-all"
        >
          <span>{viewAllText}</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
};
