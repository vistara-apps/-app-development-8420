import React, { useState } from 'react';
import { X, Upload, Type, Image } from 'lucide-react';

const ContributionForm = ({ statue, onClose, variant = 'text' }) => {
  const [contributionType, setContributionType] = useState('text');
  const [textContent, setTextContent] = useState('');
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Mock submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Reset form
      setTextContent('');
      setFile(null);
      
      alert('Your contribution has been submitted for moderation!');
      onClose();
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center z-20 p-4">
      <div className="w-full max-w-md bg-surface rounded-xl border border-surface max-h-96 overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-surface">
          <div>
            <h3 className="text-lg font-semibold text-text">Share Your Story</h3>
            <p className="text-sm text-text-secondary">About {statue.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-bg rounded-full flex items-center justify-center text-text-secondary hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Contribution Type */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Contribution Type
            </label>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setContributionType('text')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-250 ${
                  contributionType === 'text'
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:text-text'
                }`}
              >
                <Type size={16} />
                <span>Text</span>
              </button>
              <button
                type="button"
                onClick={() => setContributionType('media')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-250 ${
                  contributionType === 'media'
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:text-text'
                }`}
              >
                <Image size={16} />
                <span>Media</span>
              </button>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Your Story
            </label>
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Share your thoughts, memories, or insights about this historical figure..."
              className="w-full p-3 bg-bg rounded-lg border border-surface text-text placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
              required
            />
          </div>

          {/* Media Upload */}
          {contributionType === 'media' && (
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Upload Image
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="flex items-center justify-center w-full h-24 bg-bg border-2 border-dashed border-surface rounded-lg cursor-pointer hover:border-primary transition-colors duration-250"
                >
                  {file ? (
                    <div className="text-center">
                      <p className="text-sm text-text">{file.name}</p>
                      <p className="text-xs text-text-secondary">Click to change</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto mb-1 text-text-secondary" size={20} />
                      <p className="text-sm text-text-secondary">Upload image</p>
                    </div>
                  )}
                </label>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!textContent.trim() || isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Contribution'}
          </button>

          <p className="text-xs text-text-secondary text-center">
            All contributions are subject to moderation before being published.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ContributionForm;