'use client';

import React from 'react';
import Link from 'next/link';

const ImageEditOptions = () => {
  // Update the routes in ImageEditOptions component
const options = [
  {
    id: 1,
    title: 'Passport Size Photo',
    description: 'Create professional passport-sized photos with perfect dimensions',
    route: '/chat?mode=passport', // Add mode parameter
    imageUrl: '/passC.png',
  },
  {
    id: 2,
    title: 'Display Picture',
    description: 'Create professional display pictures for social media and profiles',
    route: '/chat?mode=dp', // Add mode parameter
    imageUrl: '/dp.png',
  },
  {
    id: 3,
    title: 'Anime Style Image',
    description: 'Transform your photos into beautiful anime art style',
    route: '/chat?mode=anime', // Add mode parameter
    imageUrl: '/anime.png',
  },
  {
    id: 4,
    title: 'Add Two Photo Together',
    description: 'Merge and combine two photos seamlessly into one',
    route: '/chat?mode=merge', // Add mode parameter
    imageUrl: '/merge.png',
  },
  {
    id: 5,
    title: 'Style My Image',
    description: 'Apply artistic styles and filters to transform your images',
    route: '/chat?mode=style', // Add mode parameter
    imageUrl: '/style.png',
  },
];

  return (
    <div className="min-h-screen p-8 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Image Editing Tools</h1>
          <p className="text-gray-400 text-lg">Choose an editing option to get started</p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          {options.map((option, index) => {
            const isLarge = index === 0;

            return (
              <Link
                key={option.id}
                href={option.route}
                className={`group relative rounded-2xl overflow-hidden bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-b-red-400 transition-all duration-300 hover:scale-[1.02] ${
                  isLarge ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className={`relative overflow-hidden bg-gray-800 ${isLarge ? 'h-64 md:h-96' : 'h-48'}`}>
                  {option.imageUrl ? (
                    <img
                      src={option.imageUrl}
                      alt={option.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <span className="text-gray-600 text-sm">Preview</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-red-400 transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {option.description}
                  </p>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ImageEditOptions;