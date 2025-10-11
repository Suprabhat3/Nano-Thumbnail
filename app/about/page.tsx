// pages/about.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative bg-black font-sans">
      {/* Crimson Shadow Background with Top Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 80, 120, 0.25), transparent 70%), #000000",
        }}
      />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="sticky top-0 z-50">
          <Navbar />
        </div>
        
        <main className="flex-grow">
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
            {/* Gradient Blob Background */}
            <div className="absolute inset-0 z-0">
              <div className="absolute w-full h-full bg-gradient-radial from-transparent via-purple-800/20 to-transparent"></div>
            </div>

            <div className="relative z-10 px-4 max-w-4xl mx-auto">
              {/* Main Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 text-center leading-tight tracking-tight">
                About{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500">
                  Nano Thumbnail
                </span>
              </h1>

              {/* Content Cards */}
              <div className="space-y-8">
                {/* Mission Card */}
                <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Mission</h2>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    We believe that creating eye-catching thumbnails shouldn't require hours of design work or expensive software. 
                    Nano Thumbnail empowers creators, marketers, and businesses to generate professional-quality thumbnails in seconds, 
                    not hours. Our AI-powered platform combines cutting-edge technology with intuitive design to make thumbnail 
                    creation accessible to everyone.
                  </p>
                </div>

                {/* What We Do Card */}
                <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">What We Do</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                        <span className="w-2 h-2 bg-pink-400 rounded-full mr-3"></span>
                        AI-Powered Creation
                      </h3>
                      <p className="text-gray-300">
                        Upload your images and describe your vision. Our AI understands your requirements and generates 
                        stunning thumbnails that capture attention and drive engagement.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                        Template Library
                      </h3>
                      <p className="text-gray-300">
                        Access a growing collection of professionally designed templates for different platforms and 
                        use cases, from YouTube videos to social media posts.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                        <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                        Multiple Formats
                      </h3>
                      <p className="text-gray-300">
                        Generate thumbnails in various aspect ratios optimized for different platforms - from YouTube's 16:9 
                        to Instagram's square format and everything in between.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                        Instant Results
                      </h3>
                      <p className="text-gray-300">
                        No more waiting for hours or days. Get professional-quality thumbnails in seconds and iterate 
                        quickly to find the perfect design for your content.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Story Card */}
                <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Story</h2>
                  <p className="text-lg text-gray-300 leading-relaxed mb-4">
                    Nano Thumbnail was born from the frustration of spending countless hours creating thumbnails that 
                    should take minutes. As content creators ourselves, we understood the pain of balancing creativity 
                    with efficiency, especially when deadlines are tight and ideas are flowing.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    We combined our passion for design with the latest advances in artificial intelligence to create 
                    a tool that doesn't just save time—it enhances creativity. Today, thousands of creators use 
                    Nano Thumbnail to bring their visions to life, faster than ever before.
                  </p>
                </div>

                {/* Values Card */}
                <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Our Values</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">Speed</h3>
                      <p className="text-gray-300">Lightning-fast results without compromising quality</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">Simplicity</h3>
                      <p className="text-gray-300">Intuitive design that anyone can master</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
                      <p className="text-gray-300">Pushing boundaries with cutting-edge AI technology</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default AboutPage;