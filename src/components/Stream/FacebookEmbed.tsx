import React from 'react';

interface FacebookEmbedProps {
  videoUrl: string;
  title?: string;
  className?: string;
}

const FacebookEmbed: React.FC<FacebookEmbedProps> = ({ 
  videoUrl, 
  title = "Facebook Video",
  className = ""
}) => {
  // Extract video ID from Facebook URL
  const extractVideoId = (url: string): string | null => {
    const match = url.match(/videos\/(\d+)/);
    return match ? match[1] : null;
  };

  const videoId = extractVideoId(videoUrl);
  
  if (!videoId) {
    return (
      <div className={`bg-gray-100 rounded-lg p-8 text-center ${className}`}>
        <p className="text-gray-600">رابط الفيديو غير صحيح</p>
      </div>
    );
  }

  const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(videoUrl)}&show_text=false&width=560`;

  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative w-full h-0 pb-[56.25%] overflow-hidden rounded-lg shadow-lg">
        <iframe
          src={embedUrl}
          title={title}
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default FacebookEmbed;
