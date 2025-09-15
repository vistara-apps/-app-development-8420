import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Share2, Plus, Volume2, VolumeX } from 'lucide-react';
import AgentChatUI from './AgentChatUI';
import ContributionForm from './ContributionForm';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ARViewfinder = ({ statue, onBack }) => {
  const [showChat, setShowChat] = useState(false);
  const [showContribution, setShowContribution] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [paid, setPaid] = useState(!statue?.isPremium);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (!statue) {
    return (
      <div className="flex items-center justify-center h-full bg-bg">
        <p className="text-text-secondary">No statue selected</p>
      </div>
    );
  }

  return (
    <div className="relative h-full bg-black overflow-hidden">
      {/* AR Camera Simulation */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-900">
        {/* Background cityscape simulation */}
        <div className="absolute inset-0 opacity-60">
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gray-900 to-transparent"></div>
          <div className="absolute top-0 left-0 w-1/4 h-full bg-gray-800 opacity-50"></div>
          <div className="absolute top-0 right-0 w-1/4 h-full bg-gray-800 opacity-40"></div>
        </div>

        {/* AR Statue Simulation */}
        <div className="absolute inset-0 flex items-center justify-center">
          {paid ? (
            <div className="relative animate-fade-in">
              {/* Statue placeholder with AR effects */}
              <div className="w-48 h-64 bg-gradient-to-t from-amber-600 via-amber-400 to-amber-300 rounded-lg shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-20 rounded-lg"></div>
                <div className="absolute inset-4 flex flex-col items-center justify-center text-black">
                  <div className="text-2xl font-bold mb-2">
                    {statue.name.split(' ').map(word => word[0]).join('')}
                  </div>
                  <div className="text-sm text-center font-medium">
                    {statue.name}
                  </div>
                </div>
                
                {/* AR anchor points */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-2 border-accent rounded-full bg-accent animate-pulse"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 border-2 border-accent rounded-full bg-accent animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-2 border-accent rounded-full bg-accent animate-pulse"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-2 border-accent rounded-full bg-accent animate-pulse"></div>
              </div>
              
              {/* Information overlay */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 px-4 py-2 rounded-lg">
                <p className="text-white text-sm font-medium">{statue.name}</p>
                <p className="text-gray-300 text-xs">{statue.era}</p>
              </div>
            </div>
          ) : (
            <div className="text-center p-6 bg-black bg-opacity-70 rounded-lg">
              <div className="w-32 h-32 bg-surface rounded-lg mb-4 mx-auto flex items-center justify-center border-2 border-dashed border-accent">
                <span className="text-accent text-4xl">🔒</span>
              </div>
              <h3 className="text-white text-lg font-semibold mb-2">Premium Content</h3>
              <p className="text-gray-300 text-sm mb-4">Unlock this AR statue experience</p>
              <button 
                onClick={handlePayment}
                className="btn-primary"
              >
                Unlock for $0.001
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setIsAudioOn(!isAudioOn)}
            className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white"
          >
            {isAudioOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          
          <button className="w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Bottom Controls */}
      {paid && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center space-x-4 z-10">
          <button
            onClick={() => setShowChat(true)}
            className="flex items-center space-x-2 bg-primary px-4 py-3 rounded-lg text-white font-medium"
          >
            <MessageCircle size={20} />
            <span>Ask AI Guide</span>
          </button>
          
          <button
            onClick={() => setShowContribution(true)}
            className="flex items-center space-x-2 bg-surface px-4 py-3 rounded-lg text-text font-medium border border-surface"
          >
            <Plus size={20} />
            <span>Add Story</span>
          </button>
        </div>
      )}

      {/* Chat Interface */}
      {showChat && paid && (
        <AgentChatUI
          statue={statue}
          onClose={() => setShowChat(false)}
          variant="withInput"
        />
      )}

      {/* Contribution Form */}
      {showContribution && paid && (
        <ContributionForm
          statue={statue}
          onClose={() => setShowContribution(false)}
          variant="text"
        />
      )}
    </div>
  );
};

export default ARViewfinder;