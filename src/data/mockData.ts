import { Content, User, Recommendation, WatchParty, Activity } from '../types';

export const mockContent: Content[] = [
  {
    contentId: '1',
    title: 'The Last of Us',
    genre: ['Drama', 'Sci-Fi', 'Thriller'],
    description: 'A post-apocalyptic drama about survival and humanity.',
    streamingPlatforms: ['HBO Max'],
    poster: 'https://images.unsplash.com/photo-1489599317067-95d0c3b8e2cf?w=300&h=450&fit=crop',
    rating: 9.1,
    year: 2023
  },
  {
    contentId: '2',
    title: 'Wednesday',
    genre: ['Comedy', 'Horror', 'Mystery'],
    description: 'A supernatural dark comedy about Wednesday Addams.',
    streamingPlatforms: ['Netflix'],
    poster: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300&h=450&fit=crop',
    rating: 8.2,
    year: 2022
  },
  {
    contentId: '3',
    title: 'Avatar: The Way of Water',
    genre: ['Action', 'Adventure', 'Fantasy'],
    description: 'The continuation of the Avatar saga.',
    streamingPlatforms: ['Disney+'],
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop',
    rating: 8.5,
    year: 2022
  },
  {
    contentId: '4',
    title: 'House of the Dragon',
    genre: ['Drama', 'Fantasy', 'Action'],
    description: 'A Game of Thrones prequel series.',
    streamingPlatforms: ['HBO Max'],
    poster: 'https://images.unsplash.com/photo-1571667192450-1e0d4b84c56e?w=300&h=450&fit=crop',
    rating: 8.7,
    year: 2022
  },
  {
    contentId: '5',
    title: 'Stranger Things 4',
    genre: ['Horror', 'Sci-Fi', 'Drama'],
    description: 'The kids of Hawkins face their biggest threat yet.',
    streamingPlatforms: ['Netflix'],
    poster: 'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=300&h=450&fit=crop',
    rating: 8.9,
    year: 2022
  }
];

export const mockUser: User = {
  farcasterId: 'user123',
  username: 'streamlover',
  preferences: ['Sci-Fi', 'Drama', 'Horror'],
  watchlist: ['1', '3'],
  friendsList: ['friend1', 'friend2', 'friend3'],
  viewingHistory: ['2', '4'],
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
};

export const mockRecommendations: Recommendation[] = [
  {
    recommendationId: 'rec1',
    userId: 'user123',
    contentId: '1',
    source: 'ai',
    reason: 'Based on your love for Sci-Fi dramas',
    content: mockContent[0]
  },
  {
    recommendationId: 'rec2',
    userId: 'user123',
    contentId: '3',
    source: 'friend',
    reason: 'Your friend Sarah recommended this',
    content: mockContent[2]
  },
  {
    recommendationId: 'rec3',
    userId: 'user123',
    contentId: '5',
    source: 'trending',
    reason: 'Trending in your area',
    content: mockContent[4]
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'act1',
    userId: 'friend1',
    username: 'sarah_watches',
    type: 'watching',
    contentId: '1',
    content: mockContent[0],
    timestamp: '2024-01-15T20:30:00Z'
  },
  {
    id: 'act2',
    userId: 'friend2',
    username: 'mike_streams',
    type: 'recommended',
    contentId: '2',
    content: mockContent[1],
    timestamp: '2024-01-15T19:15:00Z'
  },
  {
    id: 'act3',
    userId: 'friend3',
    username: 'alex_binges',
    type: 'watchlist',
    contentId: '4',
    content: mockContent[3],
    timestamp: '2024-01-15T18:45:00Z'
  }
];

export const mockWatchParties: WatchParty[] = [
  {
    watchPartyId: 'party1',
    contentId: '1',
    hostId: 'user123',
    participantIds: ['friend1', 'friend2'],
    startTime: '2024-01-16T21:00:00Z',
    status: 'waiting',
    content: mockContent[0]
  }
];