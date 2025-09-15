import React, { useState, useEffect } from 'react';
import StatueCard from './StatueCard';
import { MapPin, Search, Filter } from 'lucide-react';

// Mock statue data
const mockStatues = [
  {
    id: 1,
    name: 'Caesar Augustus',
    description: 'The first Roman Emperor, witness to the birth of an empire.',
    location: { lat: 40.7589, lng: -73.9851 },
    distance: '0.2 km',
    era: 'Ancient Rome',
    creator: 'HistoryLabs',
    isPremium: false,
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 2,
    name: 'Leonardo da Vinci',
    description: 'Renaissance genius demonstrating his latest invention.',
    location: { lat: 40.7614, lng: -73.9776 },
    distance: '0.5 km',
    era: 'Renaissance',
    creator: 'ArtisticVisions',
    isPremium: true,
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 3,
    name: 'Marie Curie',
    description: 'The Nobel laureate explaining her groundbreaking research.',
    location: { lat: 40.7505, lng: -73.9934 },
    distance: '0.8 km',
    era: 'Modern Era',
    creator: 'ScienceStories',
    isPremium: false,
    imageUrl: '/api/placeholder/300/200'
  }
];

const MapView = ({ onStatueSelect }) => {
  const [statues, setStatues] = useState(mockStatues);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredStatues = statues.filter(statue => {
    const matchesSearch = statue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         statue.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'premium' && statue.isPremium) ||
                         (selectedFilter === 'free' && !statue.isPremium);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Search and Filter */}
      <div className="p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search statues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface rounded-lg border border-surface text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div className="flex space-x-2">
          {['all', 'free', 'premium'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-250 ${
                selectedFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:text-text'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mx-4 mb-4 h-48 bg-surface rounded-lg border border-surface flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-20"></div>
        <div className="text-center z-10">
          <MapPin className="mx-auto mb-2 text-accent" size={32} />
          <p className="text-text-secondary text-sm">Interactive Map View</p>
          <p className="text-xs text-text-secondary mt-1">AR statues nearby</p>
        </div>
        
        {/* Mock map pins */}
        <div className="absolute top-4 left-8 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
        <div className="absolute bottom-6 right-12 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
        <div className="absolute top-12 right-6 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
      </div>

      {/* Statue List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <h3 className="text-lg font-semibold text-text mb-3">
          Nearby Statues ({filteredStatues.length})
        </h3>
        <div className="space-y-3">
          {filteredStatues.map((statue) => (
            <StatueCard
              key={statue.id}
              statue={statue}
              onSelect={() => onStatueSelect(statue)}
              variant="default"
            />
          ))}
        </div>
        
        {filteredStatues.length === 0 && (
          <div className="text-center py-8">
            <p className="text-text-secondary">No statues found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapView;