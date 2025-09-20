import React from 'react';

interface BaseFrameContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function BaseFrameContainer({ children, className = '' }: BaseFrameContainerProps) {
  return (
    <div className={`max-w-screen-sm mx-auto px-4 py-6 min-h-screen ${className}`}>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}