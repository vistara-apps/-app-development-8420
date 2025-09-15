import React, { useState } from 'react';
import AppShell from './components/AppShell';
import MapView from './components/MapView';
import ARViewfinder from './components/ARViewfinder';
import ProfileView from './components/ProfileView';
import CreatorStudio from './components/CreatorStudio';

function App() {
  const [currentView, setCurrentView] = useState('map');
  const [selectedStatue, setSelectedStatue] = useState(null);

  const handleViewChange = (view) => {
    setCurrentView(view);
    if (view !== 'ar') {
      setSelectedStatue(null);
    }
  };

  const handleStatueSelect = (statue) => {
    setSelectedStatue(statue);
    setCurrentView('ar');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'map':
        return <MapView onStatueSelect={handleStatueSelect} />;
      case 'ar':
        return <ARViewfinder statue={selectedStatue} onBack={() => setCurrentView('map')} />;
      case 'profile':
        return <ProfileView />;
      case 'creator':
        return <CreatorStudio />;
      default:
        return <MapView onStatueSelect={handleStatueSelect} />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={handleViewChange}>
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;