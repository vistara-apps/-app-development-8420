import React from 'react';
import { User, Calendar, Settings, Share2 } from 'lucide-react';

const ProfileHeader = ({ user, variant = 'default' }) => {
  return (
    <div className="bg-surface border-b border-surface">
      <div className="p-4">
        {/* User Info */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <User className="text-white" size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-text">{user.username}</h2>
            <p className="text-sm text-text-secondary">{user.walletAddress}</p>
            <div className="flex items-center space-x-1 mt-1">
              <Calendar size={14} className="text-text-secondary" />
              <span className="text-sm text-text-secondary">Joined {user.joinDate}</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="w-8 h-8 bg-bg rounded-full flex items-center justify-center text-text-secondary hover:text-text">
              <Share2 size={16} />
            </button>
            <button className="w-8 h-8 bg-bg rounded-full flex items-center justify-center text-text-secondary hover:text-text">
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;