import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, MicOff } from 'lucide-react';
import { useAIChat } from '../hooks/useAIChat';

const AgentChatUI = ({ statue, onClose, variant = 'withInput' }) => {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const { messages, sendMessage, isLoading } = useAIChat(statue);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim()) return;
    
    await sendMessage(message);
    setMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-end z-20 animate-slide-up">
      <div className="w-full max-h-2/3 bg-surface rounded-t-xl border-t border-surface">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-surface">
          <div>
            <h3 className="text-lg font-semibold text-text">AI Historical Guide</h3>
            <p className="text-sm text-text-secondary">Ask about {statue.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-bg rounded-full flex items-center justify-center text-text-secondary hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="h-64 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-text-secondary mb-4">
                Welcome! I'm your AI guide for {statue.name}.
              </p>
              <p className="text-sm text-text-secondary">
                Ask me anything about this historical figure, their era, or their significance!
              </p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-br-sm'
                    : 'bg-bg text-text rounded-bl-sm'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-bg text-text p-3 rounded-lg rounded-bl-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        {variant === 'withInput' && (
          <div className="p-4 border-t border-surface">
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about the statue..."
                  className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={1}
                />
              </div>
              
              <button
                onClick={() => setIsListening(!isListening)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-250 ${
                  isListening ? 'bg-accent text-white' : 'bg-bg text-text-secondary hover:text-text'
                }`}
              >
                {isListening ? <Mic size={20} /> : <MicOff size={20} />}
              </button>
              
              <button
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity duration-250"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentChatUI;