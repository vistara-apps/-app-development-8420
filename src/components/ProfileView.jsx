import React, { useState } from 'react';
import { User, MapPin, Crown, Calendar, Share2, Settings } from 'lucide-react';
import StatueCard from './StatueCard';
import ProfileHeader from './ProfileHeader';

const mockUserData = {
  username: 'HistoryExplorer',
  walletAddress: '0x1234...5678',
  joinDate: 'March 2024',
  stats: {
    statuesVisited: 12,
    storiesShared: 8,
    followers: 156,
    following: 89
  },
  recentVisits: [
    {
      id: 1,
      name: 'Caesar Augustus',
      description: 'The first Roman Emperor, witness to the birth of an empire.',
      location: { lat: 40.7589, lng: -73.9851 },
      distance: '0.2 km',
      era: 'Ancient Rome',
      creator: 'HistoryLabs',
      isPremium: false,
      visitDate: '2 days ago'
    },
    {
      id: 2,
      name: 'Marie Curie',
      description: 'The Nobel laureate explaining her groundbreaking research.',
      location: { lat: 40.7505, lng: -73.9934 },
      distance: '0.8 km',
      era: 'Modern Era',
      creator: 'ScienceStories',
      isPremium: false,
      visitDate: '1 week ago'
    }
  ],
  contributions: [
    {
      id: 1,
      statue: 'Caesar Augustus',
      content: 'Standing here, I can almost feel the weight of history...',
      type: 'text',
      date: '3 days ago',
      upvotes: 24
    },
    {
      id: 2,
      statue: 'Marie Curie',
      content: 'Her dedication to science continues to inspire...',
      type: 'text',
      date: '1 week ago',
      upvotes: 18
    }
  ]
};

const ProfileView = () => {
  const [activeTab, setActiveTab] = useState('visits');
  const [userData, setUserData] = useState(mockUserData);

  const tabs = [
    { id: 'visits', label: 'Recent Visits' },
    { id: 'contributions', label: 'My Stories' },
    { id: 'achievements', label: 'Achievements' }
  ];

  return (
    <div className="h-full overflow-y-auto bg-bg">
      {/* Profile Header */}
      <ProfileHeader user={userData} variant="default" />

      {/* Stats Grid */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-accent">{userData.stats.statuesVisited}</div>
            <div className="text-sm text-text-secondary">Statues Visited</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-primary">{userData.stats.storiesShared}</div>
            <div className="text-sm text-text-secondary">Stories Shared</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-text">{userData.stats.followers}</div>
            <div className="text-sm text-text-secondary">Followers</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-text">{userData.stats.following}</div>
            <div className="text-sm text-text-secondary">Following</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="px-4">
        <div className="flex space-x-1 bg-surface rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-250 ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 py-4 pb-8">
        {activeTab === 'visits' && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-text mb-3">Recent Visits</h3>
            {userData.recentVisits.map((statue) => (
              <div key={statue.id} className="relative">
                <StatueCard statue={statue} onSelect={() => {}} variant="compact" />
                <div className="absolute top-2 right-2 text-xs text-text-secondary bg-surface px-2 py-1 rounded">
                  {statue.visitDate}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'contributions' && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-text mb-3">My Stories</h3>
            {userData.contributions.map((contribution) => (
              <div key={contribution.id} className="card p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-text">{contribution.statue}</h4>
                  <span className="text-xs text-text-secondary">{contribution.date}</span>
                </div>
                <p className="text-sm text-text-secondary mb-3 line-clamp-2">
                  {contribution.content}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary capitalize">
                    {contribution.type} story
                  </span>
                  <div className="flex items-center space-x-1 text-accent">
                    <span className="text-sm">❤️</span>
                    <span className="text-sm">{contribution.upvotes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-text mb-3">Achievements</h3>
            <div className="space-y-3">
              <div className="card p-4 flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Crown className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-text">First Explorer</h4>
                  <p className="text-sm text-text-secondary">Visited your first AR statue</p>
                </div>
                <div className="text-accent text-sm">✓</div>
              </div>
              
              <div className="card p-4 flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Share2 className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-text">Storyteller</h4>
                  <p className="text-sm text-text-secondary">Shared 5 stories</p>
                </div>
                <div className="text-accent text-sm">✓</div>
              </div>

              <div className="card p-4 flex items-center space-x-3 opacity-50">
                <div className="w-12 h-12 bg-surface border-2 border-dashed border-text-secondary rounded-full flex items-center justify-center">
                  <MapPin className="text-text-secondary" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-text-secondary">Time Traveler</h4>
                  <p className="text-sm text-text-secondary">Visit 25 different statues</p>
                </div>
                <div className="text-text-secondary text-sm">12/25</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileView;