import React from 'react';
import { User } from 'lucide-react';

interface UserAvatarProps {
  src?: string;
  alt?: string;
  variant?: 'small' | 'medium';
  className?: string;
}

export function UserAvatar({ src, alt, variant = 'medium', className = '' }: UserAvatarProps) {
  const sizes = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12'
  };

  if (!src) {
    return (
      <div className={`${sizes[variant]} bg-surface rounded-full flex items-center justify-center ${className}`}>
        <User className="w-1/2 h-1/2 text-secondary-text" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'User avatar'}
      className={`${sizes[variant]} rounded-full object-cover ${className}`}
    />
  );
}