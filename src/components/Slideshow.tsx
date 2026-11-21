
import React, { useState, useEffect } from 'react';
import './Slideshow.css';

interface SlideshowProps {
  images: string[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
}

const Slideshow: React.FC<SlideshowProps> = ({
  images,
  autoPlay = true,
  autoPlayInterval = 5000,
  showControls = true,
  showIndicators = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % images.length
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    if (!autoPlay || isPaused || images.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) =>
        (prev + 1) % images.length
      );
    }, autoPlayInterval);

    return () => window.clearInterval(interval);
  }, [autoPlay, autoPlayInterval, images.length, isPaused]);

  useEffect(() => {
    setCurrentIndex((prev) =>
      images.length === 0 ? 0 : Math.min(prev, images.length - 1)
    );
  }, [images.length]);

  if (images.length === 0) {
    return (
      <div className="slideshow no-images">
        <p>No images available</p>
      </div>
    );
  }

  return (
    <div
      className="slideshow"
      aria-label="WishIN Bloom product gallery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="slide-container">
        <div
          className="slides"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`
          }}
        >
          {images.map((image, index) => (
            <div className="slide" key={`${image}-${index}`}>
              <img
                src={image}
                alt={`WishIN Bloom gallery image ${index + 1}`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>

        {showControls && images.length > 1 && (
          <>
            <button
              type="button"
              className="slide-control prev"
              onClick={prevSlide}
              aria-label="Previous image"
            >
              &#8249;
            </button>

            <button
              type="button"
              className="slide-control next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              &#8250;
            </button>
          </>
        )}
      </div>

      {showIndicators && images.length > 1 && (
        <div className="slide-indicators">
          {images.map((_, index) => (
            <button
              type="button"
              key={index}
              className={`indicator ${
                index === currentIndex ? 'active' : ''
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Slideshow;
