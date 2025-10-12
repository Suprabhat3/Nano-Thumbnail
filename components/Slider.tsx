"use client";
import React, { useState, useEffect, useRef } from "react";

type Props = {
  images?: string[];
  autoPlayInterval?: number;
};

export default function TopResultsSlider({ images, autoPlayInterval = 5000 }: Props) {
  const defaultImages = [
    "/passC.png",
    "/style.png",
    "/anime.png",
    "/merge.png",
    "/dp.png",
  ];
  const slides = images && images.length > 0 ? images : defaultImages;

  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const len = slides.length;
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  
  const minSwipeDistance = 50;

  // Auto-play effect
  useEffect(() => {
    if (isPaused || len <= 1) return;

    autoPlayRef.current = setInterval(() => {
      setIsTransitioning(true);
      setIndex((i) => (i + 1) % len);
      setTimeout(() => setIsTransitioning(false), 500);
    }, autoPlayInterval);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [index, isPaused, len, autoPlayInterval]);

  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const prev = () => {
    if (isTransitioning) return;
    resetAutoPlay();
    setIsTransitioning(true);
    setIndex((i) => (i - 1 + len) % len);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const next = () => {
    if (isTransitioning) return;
    resetAutoPlay();
    setIsTransitioning(true);
    setIndex((i) => (i + 1) % len);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance) {
      next();
    } else if (distance < -minSwipeDistance) {
      prev();
    }
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section className="w-full max-w-7xl mx-auto py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12 text-white">
        Our Top Results
      </h2>

      {/* Slider Container */}
      <div
        className="relative group"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Main Slider */}
        <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-2xl bg-gray-100">
          {/* Aspect ratio container */}
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            {/* Slides */}
            <div
              className="absolute inset-0 flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {slides.map((src, i) => (
                <div
                  key={i}
                  className="min-w-full flex-shrink-0 relative"
                >
                  <img
                    src={src}
                    alt={`Result ${i + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                  {/* Optional overlay for better text readability if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Previous Button - Hidden on mobile, visible on hover on desktop */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          disabled={isTransitioning}
          className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 bg-white/90 hover:bg-white text-gray-800 rounded-full items-center justify-center shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Next Button - Hidden on mobile, visible on hover on desktop */}
        <button
          onClick={next}
          aria-label="Next slide"
          disabled={isTransitioning}
          className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 bg-white/90 hover:bg-white text-gray-800 rounded-full items-center justify-center shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center gap-2 md:gap-3 mt-6 md:mt-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (!isTransitioning) {
                  resetAutoPlay();
                  setIsTransitioning(true);
                  setIndex(i);
                  setTimeout(() => setIsTransitioning(false), 500);
                }
              }}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : "false"}
              disabled={isTransitioning}
              className={`transition-all duration-300 rounded-full ${
                i === index 
                  ? "bg-blue-600 w-8 md:w-10 h-3 md:h-3.5" 
                  : "bg-gray-300 hover:bg-gray-400 w-3 md:w-3.5 h-3 md:h-3.5"
              } disabled:cursor-not-allowed`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="text-center mt-4 md:mt-6">
          <span className="text-sm md:text-base text-gray-600 font-medium">
            {index + 1} / {len}
          </span>
        </div>
      </div>
    </section>
  );
}