import React, { useState, useEffect } from 'react';
import YouTubeEmbed from './YouTubeEmbed';
import FacebookEmbed from './FacebookEmbed';
import { StreamSource } from '../../types';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

interface StreamPlayerProps {
  stream: StreamSource;
  className?: string;
}

const StreamPlayer: React.FC<StreamPlayerProps> = ({ stream, className = "" }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const renderStream = () => {
    if (stream.platform === 'youtube') {
      // Extract video ID from YouTube URL
      const videoId = stream.url.includes('youtube.com/watch?v=') 
        ? stream.url.split('v=')[1]?.split('&')[0]
        : stream.url.includes('youtu.be/')
        ? stream.url.split('youtu.be/')[1]?.split('?')[0]
        : null;

      if (!videoId) {
        return (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600">رابط YouTube غير صحيح</p>
          </div>
        );
      }

      return (
        <YouTubeEmbed
          videoId={videoId}
          title={stream.title}
          className="w-full"
        />
      );
    } else if (stream.platform === 'facebook') {
      return (
        <FacebookEmbed
          videoUrl={stream.url}
          title={stream.title}
          className="w-full"
        />
      );
    }

    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <p className="text-gray-600">نوع البث غير مدعوم</p>
      </div>
    );
  };

  return (
    <div className={`relative ${className}`}>
      {/* Stream Container */}
      <div className="relative">
        {renderStream()}
        
        {/* Overlay Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black bg-opacity-50 rounded-lg p-3">
          <div className="flex items-center space-x-3 space-x-reverse">
            <button
              onClick={togglePlayPause}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            
            <button
              onClick={toggleMute}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </button>
          </div>

          <div className="flex items-center space-x-3 space-x-reverse">
            <span className="text-white text-sm font-medium">
              {stream.title}
            </span>
            
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <Maximize className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Stream Info */}
      <div className="mt-4">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {stream.title}
        </h2>
        {stream.description && (
          <p className="text-gray-600">
            {stream.description}
          </p>
        )}
        <div className="flex items-center mt-2 text-sm text-gray-500">
          <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
            {stream.platform === 'youtube' ? 'YouTube' : 'Facebook'}
          </span>
          <span className="mr-3">
            {stream.isActive ? 'مباشر الآن' : 'غير نشط'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StreamPlayer;
