"use client"
import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Download, Loader } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { auth } from '@/lib/firebase'; // Import your auth

interface Image {
  id: string;
  imageUrl: string;
  editMode: string;
  timestamp: number;
  createdAt: string;
}

const ImageGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<Image | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [images, setImages] = useState<Image[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user images from Firebase
  useEffect(() => {
    const fetchUserImages = async () => {
      try {
        setIsLoading(true);
        const userId = auth.currentUser?.uid || 'anonymous';
        
        const response = await fetch(`/api/save-to-firebase?userId=${userId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch images');
        }

        setImages(data.images);
      } catch (err: any) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserImages();
  }, []);

  const openImage = (index: number): void => {
    setCurrentIndex(index);
    setSelectedImage(images[index]);
  };

  const closeModal = (): void => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'next' | 'prev'): void => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % images.length 
      : (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  const downloadImage = async (url: string, id: string): Promise<void> => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `image-${id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div 
      className="min-h-screen p-8"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 140, 0, 0.15), rgba(147, 0, 255, 0.15) 50%, transparent 70%), #000000'
      }}
    >
      <Navbar />
      <div className="max-w-7xl mx-auto py-15 text-center">
        <h1 className="text-4xl font-bold text-white mb-2 mt-5">My Gallery</h1>
        <p className="text-gray-400 mb-12">Your processed images</p>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <Loader className="animate-spin text-pink-400" size={48} />
          </div>
        ) : error ? (
          <div className="text-red-400 text-center p-8">
            <p>Error loading images: {error}</p>
          </div>
        ) : images.length === 0 ? (
          <div className="text-gray-400 text-center p-8">
            <p>No images yet. Start by processing an image!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={image.id}
                className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-105"
                onClick={() => openImage(index)}
              >
                <img
                  src={image.imageUrl}
                  alt={`${image.editMode} processed image`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                      e.stopPropagation();
                      downloadImage(image.imageUrl, image.id);
                    }}
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white text-black p-2 rounded-full transition-colors"
                    title="Download image"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg capitalize">{image.editMode}</h3>
                    <p className="text-gray-300 text-sm">{formatDate(image.timestamp)}</p>
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <ZoomIn className="text-white w-12 h-12 opacity-80" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              downloadImage(selectedImage.imageUrl, selectedImage.id);
            }}
            className="absolute top-4 right-16 bg-white/90 hover:bg-white text-black p-2 rounded-lg transition-colors z-10"
            title="Download image"
          >
            <Download className="w-6 h-6" />
          </button>

          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              navigateImage('next');
            }}
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div 
            className="max-w-6xl max-h-full"
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
          >
            <img
              src={selectedImage.imageUrl}
              alt={`${selectedImage.editMode} processed image`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <h2 className="text-white text-2xl font-semibold capitalize">{selectedImage.editMode}</h2>
              <p className="text-gray-400 mt-1">{formatDate(selectedImage.timestamp)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;