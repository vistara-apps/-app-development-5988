import React, { useState, useEffect } from 'react';
import { BaseFrameContainer } from './components/BaseFrameContainer';
import { Header } from './components/Header';
import { OnboardingFlow } from './components/OnboardingFlow';
import { RecommendationsView } from './components/RecommendationsView';
import { FriendActivityFeed } from './components/FriendActivityFeed';
import { WatchPartyModal } from './components/WatchPartyModal';
import { PremiumFeatureModal } from './components/PremiumFeatureModal';
import { NotificationBanner } from './components/NotificationBanner';
import { Navigation, Home, Users, Compass } from 'lucide-react';
import { 
  mockUser, 
  mockRecommendations, 
  mockActivities, 
  mockContent 
} from './data/mockData';
import { User, Recommendation, Activity, Content } from './types';

type View = 'onboarding' | 'recommendations' | 'activity' | 'discover';

function App() {
  const [currentView, setCurrentView] = useState<View>('onboarding');
  const [user, setUser] = useState<User | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [activities] = useState<Activity[]>(mockActivities);
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [showWatchParty, setShowWatchParty] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [notification, setNotification] = useState<{message: string, variant: 'info' | 'success' | 'warning'} | null>(null);

  useEffect(() => {
    // Simulate loading user data
    const savedUser = localStorage.getItem('streamfrens-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('recommendations');
      setRecommendations(mockRecommendations);
    }
  }, []);

  const handleOnboardingComplete = (preferences: string[]) => {
    const newUser = { ...mockUser, preferences };
    setUser(newUser);
    localStorage.setItem('streamfrens-user', JSON.stringify(newUser));
    setCurrentView('recommendations');
    setRecommendations(mockRecommendations);
    setNotification({
      message: 'Welcome to StreamFrens! Your personalized recommendations are ready.',
      variant: 'success'
    });
  };

  const handleStartWatchParty = (contentId: string) => {
    const content = mockContent.find(c => c.contentId === contentId);
    if (content) {
      setSelectedContent(content);
      setShowWatchParty(true);
    }
  };

  const handleWatchPartyStart = (invitedFriends: string[]) => {
    setNotification({
      message: `Watch party started! ${invitedFriends.length} friends invited.`,
      variant: 'success'
    });
  };

  const handleAddToWatchlist = (contentId: string) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      watchlist: [...user.watchlist, contentId]
    };
    setUser(updatedUser);
    localStorage.setItem('streamfrens-user', JSON.stringify(updatedUser));
    setNotification({
      message: 'Added to your watchlist!',
      variant: 'success'
    });
  };

  const handlePremiumFeature = () => {
    setShowPremiumModal(true);
  };

  const handlePremiumSuccess = () => {
    setNotification({
      message: 'Premium feature unlocked! Enjoy extended watch parties.',
      variant: 'success'
    });
  };

  const navigation = [
    { id: 'recommendations', label: 'Home', icon: Home },
    { id: 'activity', label: 'Friends', icon: Users },
    { id: 'discover', label: 'Discover', icon: Compass },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-bg">
      <Header />
      
      <BaseFrameContainer>
        {notification && (
          <NotificationBanner
            message={notification.message}
            variant={notification.variant}
            onClose={() => setNotification(null)}
          />
        )}

        {currentView === 'onboarding' && (
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        )}

        {currentView === 'recommendations' && (
          <RecommendationsView
            recommendations={recommendations}
            onStartWatchParty={handleStartWatchParty}
            onAddToWatchlist={handleAddToWatchlist}
          />
        )}

        {currentView === 'activity' && (
          <FriendActivityFeed
            activities={activities}
            onContentClick={(contentId) => {
              const content = mockContent.find(c => c.contentId === contentId);
              if (content) {
                setSelectedContent(content);
                setShowWatchParty(true);
              }
            }}
          />
        )}

        {currentView === 'discover' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text">Discover Niche Content</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Sci-Fi Epics', 'Indie Animation', 'True Crime', 'K-Drama'].map((category) => (
                <button
                  key={category}
                  onClick={handlePremiumFeature}
                  className="card text-left hover:bg-surface/70 transition-colors"
                >
                  <h3 className="font-medium text-text mb-2">{category}</h3>
                  <p className="text-sm text-secondary-text">
                    Curated by the community
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {user && currentView !== 'onboarding' && (
          <nav className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-sm border-t border-surface">
            <div className="max-w-screen-sm mx-auto px-4">
              <div className="flex justify-around py-2">
                {navigation.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setCurrentView(id as View)}
                    className={`
                      flex flex-col items-center gap-1 py-2 px-4 rounded-md transition-colors
                      ${currentView === id 
                        ? 'text-accent bg-accent/20' 
                        : 'text-secondary-text hover:text-text'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
        )}
      </BaseFrameContainer>

      {showWatchParty && selectedContent && (
        <WatchPartyModal
          content={selectedContent}
          onClose={() => setShowWatchParty(false)}
          onStartParty={handleWatchPartyStart}
        />
      )}

      {showPremiumModal && (
        <PremiumFeatureModal
          featureName="Extended Watch Parties"
          description="Unlock longer watch parties and exclusive community features"
          price="$0.05"
          onClose={() => setShowPremiumModal(false)}
          onSuccess={handlePremiumSuccess}
        />
      )}
    </div>
  );
}

export default App;