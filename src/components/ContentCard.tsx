import React from 'react';
import { Play, Plus, Star } from 'lucide-react';
import { Content } from '../types';

interface ContentCardProps {
  content: Content;
  variant?: 'horizontal' | 'vertical';
  onPlay?: () => void;
  onAddToWatchlist?: () => void;
  className?: string;
}

export function ContentCard({ 
  content, 
  variant = 'vertical', 
  onPlay, 
  onAddToWatchlist,
  className = '' 
}: ContentCardProps) {
  if (variant === 'horizontal') {
    return (
      <div className={`card flex gap-md ${className}`}>
        <img 
          src={content.poster} 
          alt={content.title}
          className="w-20 h-28 object-cover rounded-md flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text truncate">{content.title}</h3>
          <p className="text-sm text-secondary-text mb-2">
            {content.year} • {content.genre.join(', ')}
          </p>
          {content.rating && (
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-4 h-4 text-accent fill-current" />
              <span className="text-sm text-secondary-text">{content.rating}</span>
            </div>
          )}
          <div className="flex gap-2">
            {onPlay && (
              <button onClick={onPlay} className="btn-primary text-xs">
                <Play className="w-3 h-3 mr-1" />
                Watch Party
              </button>
            )}
            {onAddToWatchlist && (
              <button onClick={onAddToWatchlist} className="btn-accent text-xs">
                <Plus className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`card ${className}`}>
      <img 
        src={content.poster} 
        alt={content.title}
        className="w-full h-48 object-cover rounded-md mb-md"
      />
      <h3 className="font-semibold text-text mb-2">{content.title}</h3>
      <p className="text-sm text-secondary-text mb-2">
        {content.year} • {content.genre.join(', ')}
      </p>
      {content.rating && (
        <div className="flex items-center gap-1 mb-md">
          <Star className="w-4 h-4 text-accent fill-current" />
          <span className="text-sm text-secondary-text">{content.rating}</span>
        </div>
      )}
      <p className="text-sm text-secondary-text mb-md line-clamp-2">
        {content.description}
      </p>
      <div className="flex gap-2">
        {onPlay && (
          <button onClick={onPlay} className="btn-primary flex-1">
            <Play className="w-4 h-4 mr-2" />
            Watch Party
          </button>
        )}
        {onAddToWatchlist && (
          <button onClick={onAddToWatchlist} className="btn-accent">
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}