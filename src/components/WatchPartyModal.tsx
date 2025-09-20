import React, { useState } from 'react';
import { X, Users, Clock } from 'lucide-react';
import { Content } from '../types';
import { ChatBubble } from './ChatBubble';

interface WatchPartyModalProps {
  content: Content;
  onClose: () => void;
  onStartParty: (invitedFriends: string[]) => void;
}

const mockFriends = [
  { id: 'friend1', username: 'sarah_watches' },
  { id: 'friend2', username: 'mike_streams' },
  { id: 'friend3', username: 'alex_binges' },
];

const mockMessages = [
  { id: '1', username: 'sarah_watches', message: 'This looks amazing!', timestamp: '9:45 PM', variant: 'received' as const },
  { id: '2', message: 'Right? Can\'t wait to watch together!', timestamp: '9:46 PM', variant: 'sent' as const },
];

export function WatchPartyModal({ content, onClose, onStartParty }: WatchPartyModalProps) {
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [newMessage, setNewMessage] = useState('');

  const toggleFriend = (friendId: string) => {
    setSelectedFriends(prev => 
      prev.includes(friendId) 
        ? prev.filter(id => id !== friendId)
        : [...prev, friendId]
    );
  };

  const handleStartParty = () => {
    onStartParty(selectedFriends);
    setIsActive(true);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // In a real app, this would send the message
      setNewMessage('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-bg rounded-lg max-w-md w-full max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b border-surface flex items-center justify-between">
          <h3 className="font-semibold text-text">Watch Party</h3>
          <button onClick={onClose} className="text-secondary-text hover:text-text">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="flex items-center gap-3">
            <img 
              src={content.poster} 
              alt={content.title}
              className="w-16 h-20 object-cover rounded-md"
            />
            <div>
              <h4 className="font-medium text-text">{content.title}</h4>
              <p className="text-sm text-secondary-text">{content.genre.join(' • ')}</p>
            </div>
          </div>

          {!isActive ? (
            <>
              <div>
                <h5 className="font-medium text-text mb-3">Invite Friends</h5>
                <div className="space-y-2">
                  {mockFriends.map(friend => (
                    <label key={friend.id} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFriends.includes(friend.id)}
                        onChange={() => toggleFriend(friend.id)}
                        className="rounded border-surface"
                      />
                      <span className="text-text">{friend.username}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStartParty}
                disabled={selectedFriends.length === 0}
                className="btn-primary w-full disabled:opacity-50"
              >
                Start Watch Party ({selectedFriends.length} friends)
              </button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 p-3 bg-accent/20 rounded-md">
                <Users className="w-5 h-5 text-accent" />
                <span className="text-accent font-medium">Party Active</span>
                <Clock className="w-4 h-4 text-accent" />
              </div>

              <div className="space-y-3 max-h-40 overflow-y-auto">
                {mockMessages.map(msg => (
                  <ChatBubble
                    key={msg.id}
                    message={msg.message}
                    username={msg.username}
                    timestamp={msg.timestamp}
                    variant={msg.variant}
                  />
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 bg-surface border border-surface rounded-md text-text placeholder-secondary-text"
                />
                <button type="submit" className="btn-primary">
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}