import { useState, useEffect } from 'react';
import { HOME_TESTIMONIALS } from '../../data/siteData';

export default function TestimonialsSlider() {
  const [itemsPerView, setItemsPerView] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 767 ? 1 : 2
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const next = window.innerWidth <= 767 ? 1 : 2;
      setItemsPerView(next);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, HOME_TESTIMONIALS.length - next)));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, HOME_TESTIMONIALS.length - itemsPerView);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const slideWidthPct = 100 / itemsPerView;
  const dotCount = maxIndex + 1;

  return (
    <section
      className="ab-testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="ab-container">
        <div className="ab-section-head wow fadeInUp">
          <span className="ab-eyebrow">Testimonials</span>
          <h2 className="ab-heading">What Our Customers Are Saying</h2>
          <p className="ab-lead">
            Real stories from clients who trust Angelic Braids 5D for neat, long-lasting braids and
            a warm salon experience.
          </p>
        </div>

        <div className="ab-testi-viewport wow fadeInUp">
          <div
            className="ab-testi-track"
            style={{ transform: `translateX(-${currentIndex * slideWidthPct}%)` }}
          >
            {HOME_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="ab-testi-slide"
                style={{ width: `${slideWidthPct}%` }}
              >
                <article className="ab-testi-card">
                  <div>
                    <div className="ab-testi-top">
                      <span className="ab-testi-quote-mark" aria-hidden="true">
                        <i className="fa fa-quote-left" />
                      </span>
                      <div className="ab-testi-stars" aria-label="5 out of 5 stars">
                        <i className="fa fa-star" aria-hidden="true" />
                        <i className="fa fa-star" aria-hidden="true" />
                        <i className="fa fa-star" aria-hidden="true" />
                        <i className="fa fa-star" aria-hidden="true" />
                        <i className="fa fa-star" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="ab-testi-text">&ldquo;{item.text}&rdquo;</p>
                  </div>

                  <div className="ab-testi-author">
                    <span className="ab-testi-avatar" aria-hidden="true">
                      {item.initials}
                    </span>
                    <div className="ab-testi-meta">
                      <h4>{item.name}</h4>
                      <span>{item.service} · Verified Client</span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="ab-testi-controls">
          <button
            type="button"
            className="ab-testi-nav"
            onClick={goPrev}
            aria-label="Previous testimonial"
          >
            <i className="fa fa-arrow-left" aria-hidden="true" />
          </button>

          <div className="ab-testi-dots" role="tablist" aria-label="Testimonial slides">
            {Array.from({ length: dotCount }, (_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                className={`ab-testi-dot${idx === currentIndex ? ' is-active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View testimonial group ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="ab-testi-nav"
            onClick={goNext}
            aria-label="Next testimonial"
          >
            <i className="fa fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
