import { useState } from 'react';
import { SITE_INFO } from '../../data/siteData';
import { submitSalonForm } from '../../utils/submitForm';

export default function HomeContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitSalonForm(form, 'home-contact');
      setStatus({ type: 'success', text: result.message });
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="ab-contact">
      <div className="ab-container">
        <div className="ab-contact-grid">
          <div className="ab-contact-info wow fadeInUp">
            <span className="ab-eyebrow ab-eyebrow-light">Get In Touch</span>
            <h2 className="ab-heading ab-heading-light">We’d Love To Hear From You.</h2>
            <p className="ab-lead ab-lead-light">
              Have questions about braiding styles, hair prep, or pricing? Reach out directly or
              send us a quick message for a complimentary consultation.
            </p>

            <div className="ab-contact-photo">
              <img
                src="/images/contact.png"
                alt="Angelic Braids 5D client portrait"
                width="705"
                height="512"
                loading="lazy"
              />
            </div>

            <div className="ab-contact-pills">
              <a href={`tel:${SITE_INFO.phone}`} className="ab-contact-pill">
                <i className="fa fa-phone" aria-hidden="true" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <a href={`mailto:${SITE_INFO.email}`} className="ab-contact-pill">
                <i className="fa fa-envelope" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="ab-contact-card wow fadeInUp" id="free-estimate-home">
            <h3 className="ab-contact-card-title">Send Us a Message</h3>
            <p className="ab-contact-card-sub">
              Fill out the form below and our salon team will get back to you promptly.
            </p>

            {status && (
              <div
                className={`ab-form-status is-dark ${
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
                <div className="ab-field">
                  <label htmlFor="home-contact-name">Name *</label>
                  <input
                    id="home-contact-name"
                    type="text"
                    name="fullName"
                    className="ab-input"
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="ab-field">
                  <label htmlFor="home-contact-email">Email</label>
                  <input
                    id="home-contact-email"
                    type="email"
                    name="email"
                    className="ab-input"
                    placeholder="Email (Optional)"
                    autoComplete="email"
                  />
                </div>

                <div className="ab-field">
                  <label htmlFor="home-contact-phone">Phone *</label>
                  <input
                    id="home-contact-phone"
                    type="tel"
                    name="phone"
                    className="ab-input"
                    placeholder="(410) 000-0000"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="ab-field">
                  <label htmlFor="home-contact-address">Address</label>
                  <input
                    id="home-contact-address"
                    type="text"
                    name="address"
                    className="ab-input"
                    placeholder="Address (Optional)"
                    autoComplete="street-address"
                  />
                </div>

                <div className="ab-field ab-form-full">
                  <label htmlFor="home-contact-message">Message</label>
                  <textarea
                    id="home-contact-message"
                    name="message"
                    className="ab-input"
                    placeholder="Tell us about your preferred style or question (Optional)"
                  />
                </div>

                <div className="ab-form-full">
                  <button
                    type="submit"
                    name="btnSubmit"
                    className="ab-btn ab-btn-primary ab-contact-submit"
                    disabled={submitting}
                  >
                    <span>{submitting ? 'Sending...' : 'Send Now'}</span>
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
      </div>
    </section>
  );
}
