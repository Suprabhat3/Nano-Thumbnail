'use client';

import React, { useState, ChangeEvent, useEffect } from 'react';
import { Download, Loader, AlertCircle, Upload, Sparkles, CheckCircle, Camera, Palette, Layers, User } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { auth } from '../lib/firebase'; 
import { useTokenStore } from '../hooks/useTokenStore';

type EditMode = 'passport' | 'anime' | 'merge' | 'style' | 'dp';

const toBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export default function UnifiedImageEditor() {
  const { tokens, decrement } = useTokenStore();
  const searchParams = useSearchParams();
  const modeParam = searchParams ? (searchParams.get('mode') as EditMode | null) : null;
  
  const [editMode, setEditMode] = useState<EditMode>(modeParam || 'passport');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [secondImage, setSecondImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (modeParam && ['passport', 'anime', 'merge', 'style'].includes(modeParam)) {
      setEditMode(modeParam);
    }
  }, [modeParam]);

  const editOptions = [
    {
      id: 'passport' as EditMode,
      title: 'Passport Photo',
      description: 'Professional passport-sized photos',
      icon: Camera,
      color: 'from-pink-500 to-rose-600',
      apiEndpoint: '/api/passport',
    },
        {
      id: 'dp' as EditMode,
      title: 'Display Picture',
      description: 'Make you Display Picture Stunning',
      icon: User,
      color: 'from-green-500 to-blue-400',
      apiEndpoint: '/api/dp',
    },
    {
      id: 'anime' as EditMode,
      title: 'Anime Style',
      description: 'Transform into anime art',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-600',
      apiEndpoint: '/api/anime',
    },
    {
      id: 'merge' as EditMode,
      title: 'Merge Photos',
      description: 'Combine two photos',
      icon: Layers,
      color: 'from-blue-500 to-cyan-600',
      apiEndpoint: '/api/merge',
    },
    {
      id: 'style' as EditMode,
      title: 'Style Transfer',
      description: 'Apply artistic styles',
      icon: Palette,
      color: 'from-orange-500 to-red-600',
      apiEndpoint: '/api/style',
    },
  ];

  const currentOption = editOptions.find(opt => opt.id === editMode)!;

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>, imageType: 'primary' | 'secondary' = 'primary') => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPEG, or WEBP)');
      return;
    }

    try {
      const base64String = await toBase64(file);
      
      if (imageType === 'primary') {
        setOriginalImage(base64String);
        setProcessedImage(null);
        setError(null);
      } else {
        setSecondImage(base64String);
      }
    } catch (err) {
      setError('Failed to read image file');
      console.error('File reading error:', err);
    }
  };

  const handleProcess = async () => {
    if (!originalImage) return;
    if (editMode === 'merge' && !secondImage) {
      setError('Please upload both images for merging');
      return;
    }
    if (tokens <= 0) {
      setError('You have insufficient balance.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const requestBody: any = { image: originalImage };
      if (editMode === 'merge' && secondImage) {
        requestBody.secondImage = secondImage;
      }
      const response = await fetch(currentOption.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to process the image.');
      }
      setProcessedImage(data.processedImage);
    } catch (err: any) {
      setError(err.message);
      setProcessedImage(null);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadToImageKit = async (base64Image: string): Promise<string | null> => {
    try {
      // Remove the data:image/png;base64, prefix if it exists
      const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, '');
      
      const response = await fetch('/api/upload-imagekit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          image: base64Data,
          fileName: `${editMode}-${Date.now()}.png`
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload to ImageKit');
      }

      return data.url;
    } catch (err: any) {
      console.error('ImageKit upload error:', err);
      setError('Failed to upload image to ImageKit');
      return null;
    }
  };

// In your UnifiedImageEditor component
const saveToFirebase = async (imageUrl: string): Promise<void> => {
  try {
    // Get userId from auth (you need to import this from your auth system)
    const userId = auth.currentUser?.uid || 'anonymous';
    
    const response = await fetch('/api/save-to-firebase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imageUrl,
        editMode,
        timestamp: Date.now(),
        userId, // Add userId here
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to save to Firebase');
    }
  } catch (err: any) {
    console.error('Firebase save error:', err);
    setError('Failed to save image URL to database');
  }
};
  const handleDownload = async () => {
    if (!processedImage || isDownloading) return;
    if (!auth.currentUser) {
      setError('You must be logged in to download.');
      return;
    }
    setIsDownloading(true);
    setError(null);
    try {
      // Decrement token in backend and Zustand
      const ok = await decrement(auth.currentUser.uid);
      if (!ok) {
        setError('You have insufficient balance.');
        setIsDownloading(false);
        return;
      }
      // Upload to ImageKit
      const imageKitUrl = await uploadToImageKit(processedImage);
      if (imageKitUrl) {
        // Save URL to Firebase
        await saveToFirebase(imageKitUrl);
      }
      // Download the image locally
      const link = document.createElement('a');
      link.href = processedImage;
      link.download = `${editMode}-photo-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err: any) {
      console.error('Download error:', err);
      setError('Failed to download image');
    } finally {
      setIsDownloading(false);
    }
  };

  const resetAll = () => {
    setOriginalImage(null);
    setSecondImage(null);
    setProcessedImage(null);
    setError(null);
  };

  const handleModeChange = (mode: EditMode) => {
    setEditMode(mode);
    resetAll();
  };
  
  return (
    <div className="relative min-h-screen w-full overflow-hidden py-15">
      <div className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 140, 0, 0.15), rgba(147, 0, 255, 0.15) 50%, transparent 70%), #000000" }} />
      <div className="absolute top-20 left-10 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '700ms' }} />

      <div className="relative z-10 min-h-screen flex flex-col p-4 py-12">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center mb-6">
              {/* <div className={`p-4 bg-gradient-to-br ${currentOption.color} rounded-3xl shadow-2xl shadow-pink-500/40`}>
                <currentOption.icon className="text-white" size={40} />
              </div> */}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-white bg-clip-text leading-tight">
              AI Image Editor
            </h1>
            <p className="text-gray-400 text-base sm:text-lg px-4">
              {currentOption.description}
            </p>
          </div>

          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-3 justify-center min-w-max px-4">
              {editOptions.map((option) => {
                const Icon = option.icon;
                const isActive = editMode === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleModeChange(option.id)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${option.color} text-white shadow-lg`
                        : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800/80 hover:text-white border border-gray-700'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="hidden sm:inline">{option.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!originalImage && !isLoading && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border border-pink-500/20 rounded-3xl p-8 text-center shadow-2xl">
                <input type="file" id="imageUpload" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e, 'primary')} disabled={isLoading} className="hidden" />
                <label htmlFor="imageUpload" className="cursor-pointer block">
                  <div className="mb-6">
                    <div className={`inline-flex p-5 bg-gradient-to-br ${currentOption.color}/20 rounded-full mb-4`}>
                      <Upload className="text-pink-400" size={40} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{editMode === 'merge' ? 'Upload First Photo' : 'Upload Your Photo'}</h3>
                  <p className="text-gray-400 text-sm mb-6">PNG, JPEG or WEBP</p>
                  <div className={`inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r ${currentOption.color} hover:opacity-90 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300`}>
                    <Upload size={20} />
                    Choose File
                  </div>
                </label>
              </div>
            </div>
          )}

          {editMode === 'merge' && originalImage && !processedImage && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-5 shadow-2xl">
                  <h3 className="text-lg font-semibold text-white mb-3">First Photo</h3>
                  <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 mb-3">
                    <img src={originalImage} alt="First" className="w-full h-auto" />
                  </div>
                  <input type="file" id="replaceFirstImage" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e, 'primary')} className="hidden" />
                  <label htmlFor="replaceFirstImage" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700/80 text-white text-sm font-medium rounded-xl cursor-pointer transition-all duration-300">
                    <Upload size={16} />
                    Replace
                  </label>
                </div>

                <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-5 shadow-2xl">
                  <h3 className="text-lg font-semibold text-white mb-3">Second Photo</h3>
                  {secondImage ? (
                    <>
                      <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 mb-3">
                        <img src={secondImage} alt="Second" className="w-full h-auto" />
                      </div>
                      <input type="file" id="replaceSecondImage" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e, 'secondary')} className="hidden" />
                      <label htmlFor="replaceSecondImage" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700/80 text-white text-sm font-medium rounded-xl cursor-pointer transition-all duration-300">
                        <Upload size={16} />
                        Replace
                      </label>
                    </>
                  ) : (
                    <>
                      <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 mb-3 aspect-square flex items-center justify-center">
                        <div className="text-center">
                          <div className="inline-flex p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full mb-3">
                            <Upload className="text-blue-400" size={32} />
                          </div>
                          <p className="text-gray-400 text-sm">Upload second image</p>
                        </div>
                      </div>
                      <input type="file" id="secondImageUpload" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e, 'secondary')} className="hidden" />
                      <label htmlFor="secondImageUpload" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 hover:opacity-90 text-white text-sm font-semibold rounded-xl cursor-pointer transition-all duration-300">
                        <Upload size={16} />
                        Choose File
                      </label>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Show uploaded image for non-merge modes */}
          {editMode !== 'merge' && originalImage && !processedImage && !isLoading && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border border-pink-500/20 rounded-3xl p-6 shadow-2xl">
                <h3 className="text-lg font-semibold text-white mb-4">Your Uploaded Photo</h3>
                <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 mb-4">
                  <img src={originalImage} alt="Uploaded" className="w-full h-auto" />
                </div>
                <input type="file" id="replaceImage" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e, 'primary')} className="hidden" />
                <label htmlFor="replaceImage" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700/80 text-white text-sm font-medium rounded-xl cursor-pointer transition-all duration-300">
                  <Upload size={16} />
                  Replace Image
                </label>
              </div>
            </div>
          )}

          {originalImage && !isLoading && !processedImage && (
            <div className="max-w-2xl mx-auto mb-8 text-center">
              <button onClick={handleProcess} disabled={editMode === 'merge' && !secondImage} className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r ${currentOption.color} text-white font-semibold rounded-2xl shadow-lg hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}>
                <Sparkles size={20} />
                Process Image
              </button>
            </div>
          )}

          {isLoading && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border border-pink-500/20 rounded-3xl p-10 text-center shadow-2xl">
                <div className="inline-flex p-5 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-full mb-6">
                  <Loader className="animate-spin text-pink-400" size={40} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Processing Your Image</h3>
                <p className="text-gray-400 text-sm">AI is working its magic...</p>
                <div className="mt-6 flex justify-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '100ms' }} />
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-gradient-to-br from-red-900/80 to-red-900/60 backdrop-blur-xl border border-red-500/30 rounded-2xl p-5 flex items-start gap-3 shadow-2xl">
                <div className="p-2 bg-red-500/20 rounded-lg shrink-0">
                  <AlertCircle className="text-red-400" size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-red-300 mb-1 text-sm">Processing Error</h4>
                  <p className="text-red-200/80 text-xs">{error}</p>
                </div>
              </div>
            </div>
          )}

          {!isLoading && processedImage && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-5 shadow-xl">
                  <h3 className="text-base font-semibold text-slate-300 mb-3">Original Photo</h3>
                  <div className="relative overflow-hidden rounded-2xl bg-slate-800/50">
                    <img src={originalImage || ''} alt="Original" className="w-full h-auto" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-900/90 to-gray-900/70 backdrop-blur-xl border-2 border-pink-500/50 rounded-3xl p-5 shadow-2xl shadow-pink-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-base font-semibold bg-gradient-to-r ${currentOption.color} text-transparent bg-clip-text`}>
                      Processed Image
                    </h3>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                      <CheckCircle size={14} />
                      Ready
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 mb-4">
                    <img src={processedImage} alt="Processed" className="w-full h-auto" />
                  </div>
                  <button 
                    onClick={handleDownload} 
                    disabled={isDownloading || tokens <= 0}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r ${currentOption.color} text-white font-semibold rounded-2xl shadow-lg hover:opacity-90 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed`}
                  >
                    {isDownloading ? (
                      <>
                        <Loader className="animate-spin" size={20} />
                        Preparing Download...
                      </>
                    ) : tokens <= 0 ? (
                      <>
                        <AlertCircle size={20} />
                        Insufficient Balance
                      </>
                    ) : (
                      <>
                        <Download size={20} />
                        Download Image
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="text-center pt-2">
                <button onClick={resetAll} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 hover:border-pink-500/30 font-medium rounded-xl transition-all duration-300">
                  <Upload size={18} />
                  Process Another Image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}