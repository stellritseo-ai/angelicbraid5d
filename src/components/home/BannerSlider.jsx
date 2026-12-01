import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BANNER_SLIDES } from '../../data/siteData';

export default function BannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  return (
    <section
      className="ab-hero"
      aria-label="Featured salon highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="ab-hero-stage">
        {BANNER_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`ab-hero-slide${isActive ? ' is-active' : ''}${
                slide.isRightAligned ? ' is-right' : ''
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="ab-hero-img"
                width="1440"
                height="660"
                fetchPriority={idx === 0 ? 'high' : 'low'}
                loading={idx === 0 ? undefined : 'lazy'}
              />
              <div className="ab-hero-scrim" aria-hidden="true" />
              <div className="ab-hero-inner">
                <div className="ab-container">
                  <div className="ab-hero-content">
                    <span className="ab-hero-badge">Braiding Care For All</span>
                    <h1 className="ab-hero-title">
                      Beautiful Results. <span>Personalized Care.</span>
                    </h1>
                    <p className="ab-hero-desc">
                      At Angelic Braids 5D, we know the right treatment can make you look and feel
                      like a million dollars. We are committed to only using top-of-the-line
                      products for added luxury. Take time to pamper yourself by booking an
                      appointment today.
                    </p>
                    <div className="ab-hero-actions">
                      <Link to="/free-estimate" className="ab-btn ab-btn-primary">
                        <i className="fa fa-calendar-check-o" aria-hidden="true" />
                        <span>Book an Appointment</span>
                      </Link>
                      <Link to="/services" className="ab-btn ab-btn-glass">
                        <span>Explore Services</span>
                        <i className="fa fa-arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          className="ab-hero-arrow ab-hero-prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <i className="fa fa-angle-left" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="ab-hero-arrow ab-hero-next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <i className="fa fa-angle-right" aria-hidden="true" />
        </button>

        <div className="ab-hero-dots" role="tablist" aria-label="Hero slides">
          {BANNER_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              className={`ab-hero-dot${idx === currentIndex ? ' is-active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
