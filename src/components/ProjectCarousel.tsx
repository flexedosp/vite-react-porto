import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ProjectCarouselProps {
  images: string[];
  title: string;
  isPortrait?: boolean;
  onImageClick?: (index: number) => void;
}

export function ProjectCarousel({ images, title, isPortrait = false, onImageClick }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const handleImageClick = () => {
    if (onImageClick) {
      onImageClick(currentIndex);
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${isPortrait ? 'h-96' : 'h-56'}`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Images Container */}
      <div
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className={`w-full h-full flex-shrink-0 ${isPortrait ? '' : ''}`}
          >
            <div 
              className={`w-full h-full flex items-center justify-center bg-black cursor-zoom-in group`}
              onClick={handleImageClick}
            >
              <img
                src={image}
                alt={`${title} - Image ${index + 1}`}
                className={`h-full ${isPortrait ? 'w-auto max-w-full object-contain' : 'w-full object-cover'} transition-transform duration-300 group-hover:scale-105`}
              />
              {/* Fullscreen Hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <div className="p-3 bg-emerald-400/20 backdrop-blur-sm rounded-full border border-emerald-400/50">
                  <Maximize2 className="text-emerald-400" size={32} />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows - Only show if more than 1 image */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full backdrop-blur-sm border border-emerald-400/30 transition-all duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft className="text-emerald-400" size={20} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full backdrop-blur-sm border border-emerald-400/30 transition-all duration-300"
            aria-label="Next image"
          >
            <ChevronRight className="text-emerald-400" size={20} />
          </button>
        </>
      )}

      {/* Dots Indicator - Only show if more than 1 image */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-emerald-400 w-6'
                  : 'bg-emerald-400/30 hover:bg-emerald-400/50'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}