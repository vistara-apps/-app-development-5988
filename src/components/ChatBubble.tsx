import React from 'react';

interface ChatBubbleProps {
  message: string;
  username?: string;
  timestamp?: string;
  variant: 'sent' | 'received';
  className?: string;
}

export function ChatBubble({ 
  message, 
  username, 
  timestamp, 
  variant, 
  className = '' 
}: ChatBubbleProps) {
  const isReceived = variant === 'received';
  
  return (
    <div className={`flex ${isReceived ? 'justify-start' : 'justify-end'} ${className}`}>
      <div className={`max-w-[80%] ${isReceived ? 'mr-auto' : 'ml-auto'}`}>
        {isReceived && username && (
          <p className="text-xs text-secondary-text mb-1">{username}</p>
        )}
        <div className={`
          px-3 py-2 rounded-lg text-sm
          ${isReceived 
            ? 'bg-surface text-text' 
            : 'bg-primary text-white'
          }
        `}>
          {message}
        </div>
        {timestamp && (
          <p className="text-xs text-secondary-text mt-1">
            {new Date(timestamp).toLocaleTimeString()}
          </p>
        )}
      </div>
    </div>
  );
}