import { Link } from 'react-router-dom';

export default function ParallaxSection() {
  return (
    <section className="ab-parallax">
      <div className="ab-container">
        <div className="ab-parallax-inner wow fadeInUp">
          <span className="ab-eyebrow ab-eyebrow-light">Ready to Transform Your Look?</span>
          <h2 className="ab-heading ab-heading-light">
            Book an Appointment with Angelic Braids 5D
          </h2>
          <p className="ab-lead ab-lead-light">
            At Angelic Braids 5D, our commitment is to exceed your expectations. Choose from a
            variety of stunning styles that showcase our dedication to precision and artistry. To
            schedule your transformation, simply tap into our booking portal and select the style
            that resonates with you. Elevate your hair game with Angelic Braids 5D – where your
            satisfaction is our top priority.
          </p>
          <div className="ab-parallax-actions">
            <Link to="/free-estimate" className="ab-btn ab-btn-primary">
              <i className="fa fa-calendar-check-o" aria-hidden="true" />
              <span>Book An Appointment</span>
            </Link>
            <Link to="/about" className="ab-btn ab-btn-glass">
              <span>Read More</span>
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
