import React from 'react';
import { MapPin, Crown, Users } from 'lucide-react';

const StatueCard = ({ statue, onSelect, variant = 'default' }) => {
  const isCompact = variant === 'compact';

  return (
    <div 
      className={`card p-4 cursor-pointer transition-all duration-250 hover:shadow-overlay hover:scale-[1.02] ${
        isCompact ? 'flex items-center space-x-3' : 'space-y-3'
      }`}
      onClick={onSelect}
    >
      {/* Image placeholder */}
      <div className={`bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center ${
        isCompact ? 'w-16 h-16 flex-shrink-0' : 'w-full h-32'
      }`}>
        <span className="text-white font-bold text-lg">
          {statue.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
        </span>
      </div>

      <div className={isCompact ? 'flex-1 min-w-0' : ''}>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className={isCompact ? 'truncate' : ''}>
            <h3 className={`font-semibold text-text ${isCompact ? 'text-sm truncate' : 'text-lg'}`}>
              {statue.name}
            </h3>
            <p className={`text-text-secondary ${isCompact ? 'text-xs' : 'text-sm'} mt-1`}>
              {statue.era} • {statue.creator}
            </p>
          </div>
          {statue.isPremium && (
            <Crown className="text-accent flex-shrink-0 ml-2" size={isCompact ? 16 : 20} />
          )}
        </div>

        {/* Description */}
        {!isCompact && (
          <p className="text-text-secondary text-sm mt-2 line-clamp-2">
            {statue.description}
          </p>
        )}

        {/* Footer */}
        <div className={`flex items-center justify-between ${isCompact ? 'mt-1' : 'mt-3'}`}>
          <div className="flex items-center space-x-1 text-text-secondary">
            <MapPin size={isCompact ? 12 : 14} />
            <span className={isCompact ? 'text-xs' : 'text-sm'}>{statue.distance}</span>
          </div>
          
          <button className={`btn-primary ${isCompact ? 'text-xs px-3 py-1' : 'text-sm'}`}>
            View AR
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatueCard;