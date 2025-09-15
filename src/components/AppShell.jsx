import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import BottomNav from './BottomNav';

const AppShell = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-surface px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CS</span>
          </div>
          <h1 className="text-xl font-semibold text-text">ChronoSculpt AR</h1>
        </div>
        <ConnectButton />
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentView={currentView} onViewChange={onViewChange} />
    </div>
  );
};

export default AppShell;