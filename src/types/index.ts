export interface User {
  farcasterId: string;
  username: string;
  preferences: string[];
  watchlist: string[];
  friendsList: string[];
  viewingHistory: string[];
  avatar?: string;
}

export interface Content {
  contentId: string;
  title: string;
  genre: string[];
  description: string;
  streamingPlatforms: string[];
  poster?: string;
  rating?: number;
  year?: number;
}

export interface Recommendation {
  recommendationId: string;
  userId: string;
  contentId: string;
  source: 'ai' | 'friend' | 'trending';
  reason: string;
  content?: Content;
}

export interface WatchParty {
  watchPartyId: string;
  contentId: string;
  hostId: string;
  participantIds: string[];
  startTime: string;
  status: 'waiting' | 'active' | 'ended';
  content?: Content;
}

export interface Activity {
  id: string;
  userId: string;
  username: string;
  type: 'watching' | 'recommended' | 'watchlist';
  contentId: string;
  content?: Content;
  timestamp: string;
}