import React, { useState } from 'react';
import { Upload, Map, Type, Image, Crown, Plus } from 'lucide-react';

const CreatorStudio = () => {
  const [activeTab, setActiveTab] = useState('create');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    era: '',
    location: '',
    model: null,
    narrative: '',
    isPremium: false
  });

  const tabs = [
    { id: 'create', label: 'Create Statue' },
    { id: 'manage', label: 'My Creations' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Mock creation process
    alert('Statue creation submitted for review!');
    setFormData({
      name: '',
      description: '',
      era: '',
      location: '',
      model: null,
      narrative: '',
      isPremium: false
    });
  };

  return (
    <div className="h-full overflow-y-auto bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-surface p-4">
        <h2 className="text-xl font-semibold text-text">Creator Studio</h2>
        <p className="text-sm text-text-secondary mt-1">
          Bring history to life with your AR statues
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="px-4 py-4">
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

      <div className="px-4 pb-8">
        {activeTab === 'create' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="card p-4 space-y-4">
              <h3 className="text-lg font-semibold text-text">Basic Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Statue Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Julius Caesar"
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Brief description of the historical figure..."
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Historical Era *
                </label>
                <select
                  value={formData.era}
                  onChange={(e) => handleInputChange('era', e.target.value)}
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select era...</option>
                  <option value="Ancient">Ancient</option>
                  <option value="Classical">Classical</option>
                  <option value="Medieval">Medieval</option>
                  <option value="Renaissance">Renaissance</option>
                  <option value="Modern">Modern</option>
                  <option value="Contemporary">Contemporary</option>
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="card p-4 space-y-4">
              <h3 className="text-lg font-semibold text-text">Location Anchoring</h3>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Location Description
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g., Central Park, NYC"
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="bg-bg p-4 rounded-lg border border-surface">
                <div className="flex items-center space-x-2 text-text-secondary mb-2">
                  <Map size={16} />
                  <span className="text-sm">GPS Coordinates</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Use device location or manually input coordinates for statue placement
                </p>
                <button
                  type="button"
                  className="mt-2 btn-secondary text-sm"
                >
                  Use Current Location
                </button>
              </div>
            </div>

            {/* 3D Model Upload */}
            <div className="card p-4 space-y-4">
              <h3 className="text-lg font-semibold text-text">3D Model</h3>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Upload 3D Model (GLB/GLTF)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".glb,.gltf"
                    onChange={(e) => handleInputChange('model', e.target.files[0])}
                    className="hidden"
                    id="model-upload"
                  />
                  <label
                    htmlFor="model-upload"
                    className="flex items-center justify-center w-full h-32 bg-bg border-2 border-dashed border-surface rounded-lg cursor-pointer hover:border-primary transition-colors duration-250"
                  >
                    {formData.model ? (
                      <div className="text-center">
                        <p className="text-sm text-text">{formData.model.name}</p>
                        <p className="text-xs text-text-secondary">Click to change</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="mx-auto mb-2 text-text-secondary" size={24} />
                        <p className="text-sm text-text-secondary">Upload 3D model file</p>
                        <p className="text-xs text-text-secondary mt-1">Supports GLB, GLTF formats</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>

            {/* AI Narrative */}
            <div className="card p-4 space-y-4">
              <h3 className="text-lg font-semibold text-text">AI Narrative Context</h3>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Historical Context
                </label>
                <textarea
                  value={formData.narrative}
                  onChange={(e) => handleInputChange('narrative', e.target.value)}
                  placeholder="Provide context for the AI guide: key events, significance, interesting facts..."
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
                <p className="text-xs text-text-secondary mt-2">
                  This information will help the AI provide accurate and engaging narratives
                </p>
              </div>
            </div>

            {/* Premium Settings */}
            <div className="card p-4 space-y-4">
              <h3 className="text-lg font-semibold text-text">Monetization</h3>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <Crown className="text-accent" size={20} />
                    <span className="text-text font-medium">Premium Content</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">
                    Require payment to view this statue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleInputChange('isPremium', !formData.isPremium)}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-250 ${
                    formData.isPremium ? 'bg-accent' : 'bg-surface'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform duration-250 ${
                      formData.isPremium ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary text-lg py-4"
            >
              Create AR Statue
            </button>

            <p className="text-xs text-text-secondary text-center">
              All submissions are reviewed before being published to ensure quality and accuracy.
            </p>
          </form>
        )}

        {activeTab === 'manage' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Plus className="mx-auto mb-4 text-text-secondary" size={48} />
              <h3 className="text-lg font-semibold text-text mb-2">No Creations Yet</h3>
              <p className="text-text-secondary mb-4">
                Start creating your first AR statue to see it here
              </p>
              <button
                onClick={() => setActiveTab('create')}
                className="btn-primary"
              >
                Create Your First Statue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatorStudio;