import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HOME_SERVICES_TOP, HOME_SERVICES_BOTTOM } from '../../data/siteData';
import BookingModal from '../BookingModal';

const FEATURED_SERVICES = [...HOME_SERVICES_TOP, ...HOME_SERVICES_BOTTOM];

export default function HomeServicesSection() {
  const [selectedService, setSelectedService] = useState(null);
  const handleClose = useCallback(() => setSelectedService(null), []);

  return (
    <>
      <section className="ab-services">
        <div className="ab-container">
          <div className="ab-section-head wow fadeInUp">
            <span className="ab-eyebrow ab-eyebrow-light">What We Have</span>
            <h2 className="ab-heading ab-heading-light">Our Best Services</h2>
            <p className="ab-lead ab-lead-light">
              Angelic Braids 5D offers a variety of signature braiding and twist styles tailored to
              elevate your natural beauty.
            </p>
          </div>

          <div className="ab-services-grid">
            {FEATURED_SERVICES.map((service) => (
              <article
                className="ab-service-card wow fadeInUp"
                key={`${service.title}-${service.image}`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="ab-service-card-img"
                  width="270"
                  height="330"
                  loading="lazy"
                />
                <div className="ab-service-card-overlay">
                  <h3 className="ab-service-card-title">{service.title}</h3>
                  <div className="ab-service-card-line" aria-hidden="true" />
                  <button
                    type="button"
                    className="ab-service-card-btn"
                    onClick={() => setSelectedService(service)}
                  >
                    <span>Book Now</span>
                    <i className="fa fa-arrow-right" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="ab-services-footer wow fadeInUp">
            <Link to="/services" className="ab-btn ab-btn-glass">
              <span>View All 20+ Services</span>
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <BookingModal service={selectedService} onClose={handleClose} />
    </>
  );
}
