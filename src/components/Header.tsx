import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-surface/50 backdrop-blur-sm border-b border-surface">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-text">StreamFrens</h1>
      </div>
      <ConnectButton />
    </header>
  );
}