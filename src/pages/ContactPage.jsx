import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import { SITE_INFO } from '../data/siteData';
import { submitSalonForm } from '../utils/submitForm';

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=8700+Liberty+Plaza+%23116,+Randallstown,+MD+21133';

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitSalonForm(form, 'contact');
      setStatus({ type: 'success', text: result.message });
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="We’re Here To Help"
        title="Contact"
        highlight="Angelic Braids 5D"
        subtitle="Reach out for braiding questions, personalized estimates, or complimentary consultations in Randallstown, MD."
        currentPage="Contact Us"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-contact-page-grid">
            <div className="ab-contact-page-info wow fadeInUp">
              <span className="ab-eyebrow">Get In Touch</span>
              <h2 className="ab-heading">
                Connect With Our <span>Salon Team</span>
              </h2>
              <p className="ab-contact-page-copy">
                We are a locally owned and operated braiding salon in Randallstown, Maryland,
                dedicated to honesty, warm hospitality, and meticulous artistry. Every appointment
                is tailored to your hair texture and personal style—competitively priced with close
                attention to every braid and detail.
              </p>

              <h3 className="ab-checklist-title">Ask our stylists how we can help:</h3>
              <ul className="ab-checklist">
                <li>
                  <i className="fa fa-check-circle" aria-hidden="true" />
                  <span>Questions on the braiding, twist, and loc services we provide</span>
                </li>
                <li>
                  <i className="fa fa-check-circle" aria-hidden="true" />
                  <span>Get a personalized quote based on your desired length and size</span>
                </li>
                <li>
                  <i className="fa fa-check-circle" aria-hidden="true" />
                  <span>Schedule a complimentary consultation or appointment</span>
                </li>
                <li>
                  <i className="fa fa-check-circle" aria-hidden="true" />
                  <span>Guidance on hair preparation and styles where hair is provided</span>
                </li>
              </ul>

              <div className="ab-info-cards">
                <a href={`tel:${SITE_INFO.phone}`} className="ab-info-card">
                  <span className="ab-info-card-icon" aria-hidden="true">
                    <i className="fa fa-phone" />
                  </span>
                  <div className="ab-info-card-body">
                    <span className="ab-info-card-label">Phone</span>
                    <span className="ab-info-card-value">{SITE_INFO.phone}</span>
                  </div>
                </a>

                <a href={`mailto:${SITE_INFO.email}`} className="ab-info-card">
                  <span className="ab-info-card-icon" aria-hidden="true">
                    <i className="fa fa-envelope" />
                  </span>
                  <div className="ab-info-card-body">
                    <span className="ab-info-card-label">Email</span>
                    <span className="ab-info-card-value">{SITE_INFO.email}</span>
                  </div>
                </a>

                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ab-info-card"
                >
                  <span className="ab-info-card-icon" aria-hidden="true">
                    <i className="fa fa-map-marker" />
                  </span>
                  <div className="ab-info-card-body">
                    <span className="ab-info-card-label">Salon Location</span>
                    <span className="ab-info-card-value">{SITE_INFO.address}</span>
                  </div>
                </a>

                <div className="ab-info-card">
                  <span className="ab-info-card-icon" aria-hidden="true">
                    <i className="fa fa-clock-o" />
                  </span>
                  <div className="ab-info-card-body">
                    <span className="ab-info-card-label">Salon Hours</span>
                    <span className="ab-info-card-value">
                      Mon – Sat: 7:00 AM – 7:00 PM · Sun: By Appointment
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ab-form-card wow fadeInUp">
              <h2 className="ab-form-card-title">Contact Us</h2>
              <p className="ab-form-card-sub">
                Fill out the form below or call us directly at {SITE_INFO.phone}.
              </p>

              {status && (
                <div
                  className={`ab-form-status ${
                    status.type === 'success' ? 'is-success' : 'is-error'
                  }`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  <i
                    className={`fa ${
                      status.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="ab-form-grid">
                  <div className="ab-light-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-user ab-input-icon" aria-hidden="true" />
                      <input
                        id="contact-name"
                        type="text"
                        name="fullName"
                        className="ab-light-input"
                        placeholder="Full Name"
                        autoComplete="name"
                        required
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="contact-email">Email</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-paper-plane ab-input-icon" aria-hidden="true" />
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        className="ab-light-input"
                        placeholder="Email (Optional)"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="contact-phone">Phone *</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-phone ab-input-icon" aria-hidden="true" />
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        className="ab-light-input"
                        placeholder="(410) 598-6572"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="contact-address">Address</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-map-marker ab-input-icon" aria-hidden="true" />
                      <input
                        id="contact-address"
                        type="text"
                        name="address"
                        className="ab-light-input"
                        placeholder="Address (Optional)"
                        autoComplete="street-address"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field ab-form-full">
                    <label htmlFor="contact-message">Message</label>
                    <div className="ab-input-wrap is-textarea">
                      <i className="fa fa-envelope ab-input-icon" aria-hidden="true" />
                      <textarea
                        id="contact-message"
                        name="message"
                        className="ab-light-input"
                        placeholder="Tell us about your preferred hairstyle or question (Optional)"
                      />
                    </div>
                  </div>

                  <div className="ab-form-full">
                    <button
                      type="submit"
                      className="ab-btn ab-btn-primary ab-contact-submit"
                      disabled={submitting}
                    >
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      <i
                        className={`fa ${submitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="ab-map-section wow fadeInUp">
            <div className="ab-map-card">
              <div className="ab-map-header">
                <div>
                  <h3>Visit Our Salon</h3>
                  <p>{SITE_INFO.address}</p>
                </div>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ab-btn ab-btn-outline-dark"
                >
                  <i className="fa fa-map-o" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
              <div className="ab-map-embed">
                <iframe
                  title="Angelic Braids 5D Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3084.650319565925!2d-76.78537612410712!3d39.36415467162812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c8184b83c7320b%3A0x7d99b406da4cb624!2s8700%20Liberty%20Plaza%20%23116%2C%20Randallstown%2C%20MD%2021133%2C%20USA!5e0!3m2!1sen!2snp!4v1711575835121!5m2!1sen!2snp"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
