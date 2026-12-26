import { useEffect, useState } from 'react';
import './Carousel.css';
import { images } from './Image/data';

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPlaying]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <section className="carousel" aria-label="Featured promotions" aria-roledescription="carousel">
      <img
        className="carousel-image"
        src={images[activeIndex].src}
        alt={images[activeIndex].alt}
      />

      <button
        className="carousel-arrow carousel-arrow-previous"
        type="button"
        aria-label="Previous slide"
        onClick={showPrevious}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        className="carousel-arrow carousel-arrow-next"
        type="button"
        aria-label="Next slide"
        onClick={showNext}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="carousel-controls">
        <button
          className="carousel-play-toggle"
          type="button"
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <span className="carousel-status" aria-live="polite">
          {activeIndex + 1} / {images.length}
        </span>
        <div className="carousel-indicators" aria-label="Choose slide">
          {images.map((image, index) => (
            <button
              key={image.src}
              className={`carousel-indicator${index === activeIndex ? ' is-active' : ''}`}
              type="button"
              aria-label={`Show slide ${index + 1}: ${image.alt}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Carousel;
