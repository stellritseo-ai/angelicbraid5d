import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import ImageLightbox from '../components/ImageLightbox';
import { PORTFOLIO_IMAGES, SERVICE_CATEGORIES } from '../data/siteData';

export default function PortfoliosPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_IMAGES;
    return PORTFOLIO_IMAGES.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const getCategoryCount = (cat) =>
    cat === 'All'
      ? PORTFOLIO_IMAGES.length
      : PORTFOLIO_IMAGES.filter((img) => img.category === cat).length;

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <>
      <PageBanner
        eyebrow="Our Portfolio"
        title="Recent Work Of"
        highlight="Angelic Braids 5D"
        subtitle="Browse real client transformations crafted at our Randallstown salon. Tap any photo to inspect every braid up close."
        currentPage="Gallery"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-filter-bar" role="tablist" aria-label="Filter gallery by style">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ab-filter-pill${active ? ' is-active' : ''}`}
                  onClick={() => handleSelectCategory(cat)}
                >
                  <span>{cat === 'All' ? 'All Works' : cat}</span>
                  <span className="ab-filter-count">{getCategoryCount(cat)}</span>
                </button>
              );
            })}
          </div>

          <div id="gallery" className="ab-portfolio-grid">
            {filteredImages.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                className="ab-portfolio-card"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${img.title} photo`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <span className="ab-portfolio-overlay" aria-hidden="true">
                  <span className="ab-portfolio-zoom-row">
                    <span className="ab-portfolio-zoom">
                      <i className="fa fa-search-plus" />
                    </span>
                  </span>
                  <span className="ab-portfolio-meta">
                    <span className="ab-portfolio-cat">{img.category}</span>
                    <span className="ab-portfolio-title">{img.title}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="ab-cta-banner wow fadeInUp">
            <div className="ab-cta-banner-copy">
              <h3>See a Style You Love?</h3>
              <p>
                Reserve your chair today or check out our full services menu to book your favorite
                look directly.
              </p>
            </div>
            <div className="ab-cta-banner-actions">
              <Link to="/services" className="ab-btn ab-btn-glass">
                <span>View Services</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link to="/free-estimate" className="ab-btn ab-btn-primary">
                <i className="fa fa-calendar-check-o" aria-hidden="true" />
                <span>Book Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={filteredImages}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
