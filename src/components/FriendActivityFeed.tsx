import React from 'react';
import { Activity } from '../types';
import { UserAvatar } from './UserAvatar';
import { Heart, Plus, Eye } from 'lucide-react';

interface FriendActivityFeedProps {
  activities: Activity[];
  onContentClick: (contentId: string) => void;
}

export function FriendActivityFeed({ activities, onContentClick }: FriendActivityFeedProps) {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'watching': return <Eye className="w-4 h-4 text-primary" />;
      case 'recommended': return <Heart className="w-4 h-4 text-accent" />;
      case 'watchlist': return <Plus className="w-4 h-4 text-secondary-text" />;
    }
  };

  const getActivityText = (activity: Activity) => {
    switch (activity.type) {
      case 'watching': return 'is watching';
      case 'recommended': return 'recommended';
      case 'watchlist': return 'added to watchlist';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text">Friend Activity</h2>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="card animate-fade-in">
            <div className="flex gap-3">
              <UserAvatar variant="small" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  {getActivityIcon(activity.type)}
                  <p className="text-sm text-text">
                    <span className="font-medium">{activity.username}</span>
                    <span className="text-secondary-text ml-1">
                      {getActivityText(activity)}
                    </span>
                  </p>
                </div>
                
                {activity.content && (
                  <div 
                    className="flex gap-3 cursor-pointer hover:bg-surface/50 p-2 rounded-md transition-colors"
                    onClick={() => onContentClick(activity.contentId)}
                  >
                    <img 
                      src={activity.content.poster} 
                      alt={activity.content.title}
                      className="w-12 h-16 object-cover rounded-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-text text-sm">{activity.content.title}</h4>
                      <p className="text-xs text-secondary-text">
                        {activity.content.year} • {activity.content.genre.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  </div>
                )}
                
                <p className="text-xs text-secondary-text mt-2">
                  {new Date(activity.timestamp).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}