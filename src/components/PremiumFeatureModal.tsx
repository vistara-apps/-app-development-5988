import React, { useState } from 'react';
import { X, Star, Clock, Users } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { NotificationBanner } from './NotificationBanner';

interface PremiumFeatureModalProps {
  featureName: string;
  description: string;
  price: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function PremiumFeatureModal({ 
  featureName, 
  description, 
  price, 
  onClose, 
  onSuccess 
}: PremiumFeatureModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);
    
    try {
      await createSession(price);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-bg rounded-lg max-w-sm w-full">
        <div className="p-4 border-b border-surface flex items-center justify-between">
          <h3 className="font-semibold text-text">Premium Feature</h3>
          <button onClick={onClose} className="text-secondary-text hover:text-text">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="text-center">
            <Star className="w-12 h-12 text-accent mx-auto mb-3" />
            <h4 className="font-semibold text-text mb-2">{featureName}</h4>
            <p className="text-sm text-secondary-text mb-4">{description}</p>
          </div>

          <div className="bg-surface rounded-md p-3">
            <div className="flex items-center justify-between">
              <span className="text-text">Price:</span>
              <span className="font-bold text-accent">{price}</span>
            </div>
          </div>

          {error && (
            <NotificationBanner
              message={error}
              variant="warning"
              onClose={() => setError(null)}
            />
          )}

          <div className="space-y-2">
            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="btn-primary w-full disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : `Pay ${price}`}
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 text-secondary-text hover:text-text transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}