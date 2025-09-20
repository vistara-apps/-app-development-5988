import React, { useState } from 'react';
import { Heart, Zap, Star, Skull } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (preferences: string[]) => void;
}

const genreOptions = [
  { id: 'action', label: 'Action', icon: Zap },
  { id: 'comedy', label: 'Comedy', icon: Heart },
  { id: 'drama', label: 'Drama', icon: Star },
  { id: 'horror', label: 'Horror', icon: Skull },
  { id: 'sci-fi', label: 'Sci-Fi', icon: Zap },
  { id: 'romance', label: 'Romance', icon: Heart },
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const toggleGenre = (genreId: string) => {
    setSelectedGenres(prev => 
      prev.includes(genreId) 
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
  };

  const handleComplete = () => {
    if (selectedGenres.length > 0) {
      onComplete(selectedGenres);
    }
  };

  return (
    <div className="card animate-slide-up">
      <h2 className="text-2xl font-bold text-text mb-2">Welcome to StreamFrens!</h2>
      <p className="text-secondary-text mb-6">
        Let's personalize your experience. What genres do you love?
      </p>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {genreOptions.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => toggleGenre(id)}
            className={`
              p-4 rounded-md border-2 transition-all
              ${selectedGenres.includes(id)
                ? 'border-accent bg-accent/20 text-accent'
                : 'border-surface bg-surface text-secondary-text hover:border-accent/50'
              }
            `}
          >
            <Icon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      <button
        onClick={handleComplete}
        disabled={selectedGenres.length === 0}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Get My Recommendations ({selectedGenres.length} selected)
      </button>
    </div>
  );
}