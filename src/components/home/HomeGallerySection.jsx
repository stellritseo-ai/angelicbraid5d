import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HOME_GALLERY_IMAGES } from '../../data/siteData';
import ImageLightbox from '../ImageLightbox';

export default function HomeGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const handleClose = useCallback(() => setLightboxIndex(null), []);

  return (
    <>
      <section className="ab-gallery">
        <div className="ab-container">
          <div className="ab-section-head wow fadeInUp">
            <span className="ab-eyebrow">Recent Works</span>
            <h2 className="ab-heading">Our Gallery</h2>
            <p className="ab-lead">
              Browse a curated look at our latest braids, twists, and protective styles crafted at
              Angelic Braids 5D.
            </p>
          </div>

          <div className="ab-gallery-bento wow fadeInUp">
            {HOME_GALLERY_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                className={`ab-gallery-item${idx === 0 ? ' is-tall' : ''}`}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Preview gallery photo ${idx + 1}`}
              >
                <img src={img.src} alt={`Angelic Braids 5D style ${idx + 1}`} loading="lazy" />
                <span className="ab-gallery-overlay" aria-hidden="true">
                  <span className="ab-gallery-zoom">
                    <i className="fa fa-search-plus" />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="ab-gallery-footer wow fadeInUp">
            <Link to="/portfolios" className="ab-btn ab-btn-primary">
              <span>View More</span>
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={HOME_GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
