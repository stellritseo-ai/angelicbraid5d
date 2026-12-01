import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import { SITE_INFO } from '../data/siteData';
import { submitSalonForm } from '../utils/submitForm';

export default function FreeEstimatePage() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitSalonForm(form, 'appointment');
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
        eyebrow="Reserve Your Chair"
        title="Book An Appointment"
        highlight="Angelic Braids 5D"
        subtitle="Request your braiding appointment or complimentary style estimate. Our salon team will confirm your visit shortly."
        currentPage="Book Appointment"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-booking-shell">
            <div className="ab-booking-perks wow fadeInUp">
              <div className="ab-perk-pill">
                <i className="fa fa-comments-o" aria-hidden="true" />
                <div>
                  <strong>Free Consultations</strong>
                  <span>Personalized style &amp; length advice</span>
                </div>
              </div>
              <div className="ab-perk-pill">
                <i className="fa fa-clock-o" aria-hidden="true" />
                <div>
                  <strong>Open 7 Days</strong>
                  <span>Mon–Sat 7am–7pm · Sun by Appt</span>
                </div>
              </div>
              <div className="ab-perk-pill">
                <i className="fa fa-phone" aria-hidden="true" />
                <div>
                  <strong>Direct Salon Line</strong>
                  <span>{SITE_INFO.phone}</span>
                </div>
              </div>
            </div>

            <div className="ab-form-card wow fadeInUp">
              <h2 className="ab-form-card-title">Your Basic Information</h2>
              <p className="ab-form-card-sub">
                Tell us how to reach you and share your preferred braiding style, date, or time.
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
                    <label htmlFor="firstName">First Name *</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-user ab-input-icon" aria-hidden="true" />
                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        className="ab-light-input"
                        placeholder="Enter Your First Name"
                        autoComplete="given-name"
                        required
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="lastName">Last Name</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-user ab-input-icon" aria-hidden="true" />
                      <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        className="ab-light-input"
                        placeholder="Enter Your Last Name"
                        autoComplete="family-name"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="est-phone">Phone Number *</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-phone ab-input-icon" aria-hidden="true" />
                      <input
                        id="est-phone"
                        type="tel"
                        name="phone"
                        className="ab-light-input"
                        placeholder="Enter Your Phone Number"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="est-cell">Alternate Phone</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-phone ab-input-icon" aria-hidden="true" />
                      <input
                        id="est-cell"
                        type="tel"
                        name="cell"
                        className="ab-light-input"
                        placeholder="Alternate Phone (Optional)"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="est-email">Email Address</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-paper-plane ab-input-icon" aria-hidden="true" />
                      <input
                        id="est-email"
                        type="email"
                        name="email"
                        className="ab-light-input"
                        placeholder="Email Address (Optional)"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field">
                    <label htmlFor="est-address">Contact Address</label>
                    <div className="ab-input-wrap">
                      <i className="fa fa-map-marker ab-input-icon" aria-hidden="true" />
                      <input
                        id="est-address"
                        type="text"
                        name="address"
                        className="ab-light-input"
                        placeholder="Contact Address (Optional)"
                        autoComplete="street-address"
                      />
                    </div>
                  </div>

                  <div className="ab-light-field ab-form-full">
                    <label htmlFor="est-message">Style &amp; Appointment Notes</label>
                    <div className="ab-input-wrap is-textarea">
                      <i className="fa fa-envelope ab-input-icon" aria-hidden="true" />
                      <textarea
                        id="est-message"
                        name="message"
                        className="ab-light-input"
                        placeholder="Share your desired style, preferred date/time, or questions (Optional)"
                      />
                    </div>
                  </div>

                  <div className="ab-form-full">
                    <button
                      type="submit"
                      className="ab-btn ab-btn-primary ab-contact-submit"
                      disabled={submitting}
                    >
                      <i
                        className={`fa ${submitting ? 'fa-spinner fa-spin' : 'fa-calendar-check-o'}`}
                        aria-hidden="true"
                      />
                      <span>{submitting ? 'Sending Request...' : 'Send Appointment Request'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
