export default function WhyChooseUsSection() {
  return (
    <section className="ab-why">
      <div className="ab-container">
        <div className="ab-section-head wow fadeInUp">
          <span className="ab-eyebrow">Our Support</span>
          <h2 className="ab-heading">Why Choose Us?</h2>
          <p className="ab-lead">
            Angelic Braids 5D offers a variety of styles to choose from which you can find on the
            booking tab.
          </p>
        </div>

        <div className="ab-why-grid">
          <article className="ab-why-card wow fadeInUp">
            <img
              src="/images/angelic-5d.png"
              alt=""
              aria-hidden="true"
              className="ab-why-card-bg"
              loading="lazy"
            />
            <div className="ab-why-card-scrim" aria-hidden="true" />
            <div className="ab-why-card-body">
              <div className="ab-why-icon">
                <img src="/images/lady.png" alt="Hair braiding icon" loading="lazy" />
              </div>
              <h3>Angelic Braids 5D</h3>
              <div className="ab-why-divider" aria-hidden="true" />
              <p>
                Looking to change it up a bit? We specialize in all types of hair braiding styles
                crafted with precision and care.
              </p>
            </div>
          </article>

          <article className="ab-why-card is-light wow fadeInUp">
            <img
              src="/images/why-choose-background.png"
              alt=""
              aria-hidden="true"
              className="ab-why-card-bg"
              loading="lazy"
            />
            <div className="ab-why-card-scrim" aria-hidden="true" />
            <div className="ab-why-card-body">
              <div className="ab-why-icon">
                <img src="/images/scissor.png" alt="Full service salon icon" loading="lazy" />
              </div>
              <h3>Full Service Salon</h3>
              <div className="ab-why-divider" aria-hidden="true" />
              <p>
                We also handle your natural or relaxed tresses all at an affordable price in a
                welcoming salon environment.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
