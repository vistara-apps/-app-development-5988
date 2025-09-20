import React from 'react';
import { ContentCard } from './ContentCard';
import { Recommendation } from '../types';

interface RecommendationsViewProps {
  recommendations: Recommendation[];
  onStartWatchParty: (contentId: string) => void;
  onAddToWatchlist: (contentId: string) => void;
}

export function RecommendationsView({ 
  recommendations, 
  onStartWatchParty, 
  onAddToWatchlist 
}: RecommendationsViewProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text">Recommended for You</h2>
      
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div key={rec.recommendationId} className="animate-fade-in">
            <p className="text-sm text-accent mb-2">
              {rec.source === 'ai' && '🤖 AI Pick'} 
              {rec.source === 'friend' && '👥 Friend Rec'} 
              {rec.source === 'trending' && '🔥 Trending'} 
              • {rec.reason}
            </p>
            {rec.content && (
              <ContentCard
                content={rec.content}
                variant="horizontal"
                onPlay={() => onStartWatchParty(rec.contentId)}
                onAddToWatchlist={() => onAddToWatchlist(rec.contentId)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}