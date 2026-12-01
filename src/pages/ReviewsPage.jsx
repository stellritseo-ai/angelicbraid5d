import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { REVIEWS_LIST } from '../data/siteData';

export default function ReviewsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Client Love"
        title="Testimonials Of"
        highlight="Angelic Braids 5D"
        subtitle="Read what our clients across Randallstown and Maryland have to say about their braiding experience."
        currentPage="Reviews"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-rating-strip wow fadeInUp">
            <div className="ab-rating-summary">
              <span className="ab-rating-score">5.0</span>
              <div className="ab-rating-details">
                <div className="ab-testi-stars" aria-label="5 out of 5 average rating">
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                </div>
                <p>Top-Rated Hair Braiding Salon · Randallstown, MD</p>
              </div>
            </div>

            <Link to="/free-estimate" className="ab-btn ab-btn-primary">
              <i className="fa fa-calendar-check-o" aria-hidden="true" />
              <span>Book Your Visit</span>
            </Link>
          </div>

          <div className="ab-reviews-grid">
            {REVIEWS_LIST.map((review) => (
              <article className="ab-testi-card wow fadeInUp" key={review.id}>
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
                  <p className="ab-testi-text">&ldquo;{review.text}&rdquo;</p>
                </div>

                <div className="ab-testi-author">
                  <span className="ab-testi-avatar" aria-hidden="true">
                    {review.initials}
                  </span>
                  <div className="ab-testi-meta">
                    <h4>{review.name}</h4>
                    <span>{review.service} · Verified Client</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="ab-cta-banner wow fadeInUp">
            <div className="ab-cta-banner-copy">
              <h3>Experience Angelic Braids 5D Yourself</h3>
              <p>
                Discover why clients return again and again for lightweight, neat, long-lasting
                braids and twists.
              </p>
            </div>
            <div className="ab-cta-banner-actions">
              <Link to="/services" className="ab-btn ab-btn-glass">
                <span>Browse Styles</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link to="/free-estimate" className="ab-btn ab-btn-primary">
                <i className="fa fa-calendar-check-o" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
