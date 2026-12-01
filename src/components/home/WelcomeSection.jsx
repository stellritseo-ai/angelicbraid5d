import { Link } from 'react-router-dom';
import { SITE_INFO } from '../../data/siteData';

export default function WelcomeSection() {
  return (
    <section className="ab-welcome">
      <div className="ab-container">
        <div className="ab-welcome-grid">
          <div className="ab-welcome-media wow fadeInLeft">
            <div className="ab-welcome-img-wrap">
              <img
                src="/images/welcome-angelic.png"
                alt="Angelic Braids 5D salon artistry"
                width="605"
                height="603"
                loading="lazy"
              />
            </div>
            <div className="ab-welcome-badge">
              <span className="ab-welcome-badge-num">10+</span>
              <div className="ab-welcome-badge-text">
                Years of Artistry
                <span>Randallstown, MD</span>
              </div>
            </div>
          </div>

          <div className="ab-welcome-body wow fadeInUp">
            <span className="ab-eyebrow">About Our Salon</span>
            <h2 className="ab-heading">
              Welcome To <span>Angelic Braids 5D</span>
            </h2>
            <p className="ab-welcome-text">
              Angelic Braids 5D is your premier destination in Randallstown, MD, for exceptional
              hair styling services that will leave you feeling heavenly. Our skilled team of beauty
              experts specializes in creating exquisite braided hairstyles, from classic cornrows to
              trendy box braids, tailored to enhance your natural beauty. We pride ourselves on our
              expertise and attention to detail, ensuring flawless, long-lasting results. Step into
              our salon and let us weave a touch of angelic beauty into your tresses.
            </p>

            <div className="ab-welcome-highlights">
              <span className="ab-highlight-chip">
                <i className="fa fa-check-circle" aria-hidden="true" />
                Women, Men &amp; Kids
              </span>
              <span className="ab-highlight-chip">
                <i className="fa fa-check-circle" aria-hidden="true" />
                Free Consultations
              </span>
              <span className="ab-highlight-chip">
                <i className="fa fa-check-circle" aria-hidden="true" />
                Hair Provided for Select Styles
              </span>
            </div>

            <div className="ab-welcome-actions">
              <Link to="/about" className="ab-btn ab-btn-primary">
                <span>Read More</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
              <a href={`tel:${SITE_INFO.phone}`} className="ab-btn ab-btn-outline-dark">
                <i className="fa fa-phone" aria-hidden="true" />
                <span>Call Us at (410) 598 6572</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
