import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import BookingModal from '../components/BookingModal';
import { ALL_SERVICES, SERVICE_CATEGORIES, SITE_INFO } from '../data/siteData';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  const handleClose = useCallback(() => setSelectedService(null), []);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return ALL_SERVICES;
    return ALL_SERVICES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const getCategoryCount = (cat) =>
    cat === 'All'
      ? ALL_SERVICES.length
      : ALL_SERVICES.filter((s) => s.category === cat).length;

  return (
    <>
      <PageBanner
        eyebrow="Our Menu"
        title="Services Of"
        highlight="Angelic Braids 5D"
        subtitle="Explore our full menu of 20 signature braiding, knotless, twist, and loc styles. Tap Book Now on any style to schedule your visit."
        currentPage="Services"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-filter-bar" role="tablist" aria-label="Filter services by style">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ab-filter-pill${active ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <span>{cat === 'All' ? 'All Styles' : cat}</span>
                  <span className="ab-filter-count">{getCategoryCount(cat)}</span>
                </button>
              );
            })}
          </div>

          <div className="ab-services-grid">
            {filteredServices.map((service) => (
              <article className="ab-service-card" key={service.id}>
                <span className="ab-service-card-badge">{service.category}</span>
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

          <div className="ab-cta-banner wow fadeInUp">
            <div className="ab-cta-banner-copy">
              <h3>Not Sure Which Style Suits You Best?</h3>
              <p>
                We offer free estimates and personalized consultations. Call us at {SITE_INFO.phone}{' '}
                or send us a booking inquiry anytime.
              </p>
            </div>
            <div className="ab-cta-banner-actions">
              <Link to="/free-estimate" className="ab-btn ab-btn-glass">
                <i className="fa fa-calendar-check-o" aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingModal service={selectedService} onClose={handleClose} />
    </>
  );
}
