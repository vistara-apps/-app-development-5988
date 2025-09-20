import React from 'react';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

interface NotificationBannerProps {
  message: string;
  variant: 'info' | 'success' | 'warning';
  onClose?: () => void;
  className?: string;
}

export function NotificationBanner({ 
  message, 
  variant, 
  onClose, 
  className = '' 
}: NotificationBannerProps) {
  const variants = {
    info: {
      bg: 'bg-primary/20',
      border: 'border-primary',
      text: 'text-primary',
      icon: Info
    },
    success: {
      bg: 'bg-accent/20',
      border: 'border-accent',
      text: 'text-accent',
      icon: CheckCircle
    },
    warning: {
      bg: 'bg-yellow-500/20',
      border: 'border-yellow-500',
      text: 'text-yellow-500',
      icon: AlertTriangle
    }
  };

  const style = variants[variant];
  const Icon = style.icon;

  return (
    <div className={`
      ${style.bg} ${style.border} ${style.text}
      border rounded-md p-3 flex items-center gap-3
      ${className}
    `}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="flex-1 text-sm">{message}</p>
      {onClose && (
        <button onClick={onClose} className="flex-shrink-0">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}