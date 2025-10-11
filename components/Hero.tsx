// components/HeroSection.tsx
"use client"
import React from 'react';

const HeroSection: React.FC = () => {
  const handleCreateImage = () => {
    try {
      window.location.href = '/chat';
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const handleViewHistory = () => {
    try {
      window.location.href = '/history';
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Blob Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-full h-full bg-gradient-radial from-transparent via-purple-800/20 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight tracking-tight">
          Create Stunning{' '}
          <span className="inline-flex items-center gap-1">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500">Image in Seconds</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Upload your image and describe your vision to create the perfect image
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <button
            onClick={handleCreateImage}
            className="px-8 py-3 bg-gradient-to-r from-pink-400 to-red-500 hover:from-pink-500 hover:to-red-600 text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Create Image
          </button>
          
          <button
            onClick={handleViewHistory}
            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white text-lg font-medium rounded-lg transition-colors border border-gray-600"
          >
            Previous Creations
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;