import React from 'react';
import { Map, Camera, User, Palette } from 'lucide-react';

const BottomNav = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'map', icon: Map, label: 'Discover' },
    { id: 'ar', icon: Camera, label: 'AR View' },
    { id: 'creator', icon: Palette, label: 'Create' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="bg-surface border-t border-surface px-4 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-all duration-250 ${
                isActive 
                  ? 'text-accent bg-accent bg-opacity-10' 
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;