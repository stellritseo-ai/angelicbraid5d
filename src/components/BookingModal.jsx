import { useEffect, useRef, useState } from 'react';
import { SITE_INFO } from '../data/siteData';
import { submitSalonForm } from '../utils/submitForm';
import '../styles/booking-modal.css';

export default function BookingModal({ service, onClose }) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const [serviceName, setServiceName] = useState('');
  const [servicePrice, setServicePrice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (service) {
      setServiceName(service.title || '');
      setServicePrice(service.price || '');
      setStatus(null);
    }
  }, [service]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitSalonForm(form, 'booking');
      setStatus({ type: 'success', text: result.message });
      form.reset();
      setServiceName(service?.title || '');
      setServicePrice(service?.price || '');
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (service) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [service]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Light-dismiss fallback for browsers without native dialog closedby="any" (e.g. Safari)
  const isPointerOutside = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handlePointerDown = (e) => {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      pressedOutsideRef.current = isPointerOutside(e);
    }
  };

  const handlePointerUp = (e) => {
    if (
      !('closedBy' in HTMLDialogElement.prototype) &&
      pressedOutsideRef.current &&
      isPointerOutside(e)
    ) {
      dialogRef.current?.close();
    }
    pressedOutsideRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      id="myModal"
      className="ab-booking-dialog"
      aria-labelledby="myModalLabel"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...{ closedby: 'any' }}
    >
      <div className="ab-booking-card">
        {/* Left Visual Service Showcase */}
        <aside className="ab-booking-aside">
          <div className="ab-booking-preview">
            <div className="ab-booking-photo">
              {service?.image && (
                <img src={service.image} alt={service.title || 'Selected service'} />
              )}
            </div>
            <div>
              <span className="ab-booking-kicker">
                <i className="fa fa-star" aria-hidden="true" />
                Selected Style
              </span>
              <h2 className="ab-booking-service-title">{service?.title || 'Braiding Style'}</h2>
              {servicePrice && (
                <div className="ab-booking-price-pill">
                  <span>Est.</span> {servicePrice}
                </div>
              )}
            </div>
          </div>

          <ul className="ab-booking-trust">
            <li>
              <i className="fa fa-check-circle" aria-hidden="true" />
              <span>Free personalized consultation included</span>
            </li>
            <li>
              <i className="fa fa-clock-o" aria-hidden="true" />
              <span>Mon – Sat: 7am – 7pm · Sun by Appt</span>
            </li>
            <li>
              <i className="fa fa-phone" aria-hidden="true" />
              <span>
                Need help? <a href={`tel:${SITE_INFO.phone}`}>{SITE_INFO.phone}</a>
              </span>
            </li>
          </ul>
        </aside>

        {/* Right Reservation Form */}
        <div className="ab-booking-main">
          <div className="ab-booking-top">
            <div>
              <span className="ab-booking-top-eyebrow">Quick Reservation</span>
              <h1 className="ab-booking-heading" id="myModalLabel">
                Book Your Appointment
              </h1>
              <p className="ab-booking-sub">
                Choose your preferred date &amp; time—we&apos;ll confirm promptly.
              </p>
            </div>
            <button
              type="button"
              className="ab-booking-close"
              aria-label="Close booking dialog"
              onClick={() => dialogRef.current?.close()}
            >
              <i className="fa fa-times" aria-hidden="true" />
            </button>
          </div>

          {status && (
            <div
              className={`ab-form-status ${status.type === 'success' ? 'is-success' : 'is-error'}`}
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
            <div className="ab-booking-grid">
              <div className="ab-booking-field">
                <label htmlFor="modal-fullname">Full Name *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-user" aria-hidden="true" />
                  <input
                    id="modal-fullname"
                    type="text"
                    name="fullName"
                    className="ab-booking-input"
                    placeholder="Your full name"
                    autoComplete="name"
                    autoFocus
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field">
                <label htmlFor="modal-phone">Phone *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-phone" aria-hidden="true" />
                  <input
                    id="modal-phone"
                    type="tel"
                    name="phone"
                    className="ab-booking-input"
                    placeholder="(410) 000-0000"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field">
                <label htmlFor="services-name">Service Name *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-scissors" aria-hidden="true" />
                  <input
                    type="text"
                    name="servicesName"
                    className="ab-booking-input is-readonly-tint"
                    id="services-name"
                    placeholder="Name of service"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field">
                <label htmlFor="services-price">Estimated Price *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-tag" aria-hidden="true" />
                  <input
                    type="text"
                    name="price"
                    className="ab-booking-input is-readonly-tint"
                    id="services-price"
                    placeholder="Price"
                    value={servicePrice}
                    onChange={(e) => setServicePrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field">
                <label htmlFor="modal-date">Book Your Date *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-calendar" aria-hidden="true" />
                  <input
                    id="modal-date"
                    type="date"
                    name="date"
                    min={today}
                    className="ab-booking-input"
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field">
                <label htmlFor="modal-time">Arrival Time *</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-clock-o" aria-hidden="true" />
                  <input
                    id="modal-time"
                    type="time"
                    name="time"
                    className="ab-booking-input"
                    required
                  />
                </div>
              </div>

              <div className="ab-booking-field ab-booking-full">
                <label htmlFor="modal-email">E-mail (Optional)</label>
                <div className="ab-booking-input-wrap">
                  <i className="fa fa-envelope" aria-hidden="true" />
                  <input
                    id="modal-email"
                    type="email"
                    name="email"
                    className="ab-booking-input"
                    placeholder="you@example.com (Optional)"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="ab-booking-field ab-booking-full">
                <label htmlFor="modal-message">Message / Hair Notes (Optional)</label>
                <div className="ab-booking-input-wrap is-textarea">
                  <i className="fa fa-comment-o" aria-hidden="true" />
                  <textarea
                    id="modal-message"
                    name="message"
                    className="ab-booking-input"
                    placeholder="Share length preference, hair color, or special requests (Optional)"
                  />
                </div>
              </div>

              <div className="ab-booking-full ab-booking-submit-wrap">
                <button type="submit" className="ab-booking-submit" disabled={submitting}>
                  <i
                    className={`fa ${submitting ? 'fa-spinner fa-spin' : 'fa-calendar-check-o'}`}
                    aria-hidden="true"
                  />
                  <span>{submitting ? 'Sending Request...' : 'Book Now'}</span>
                </button>
                <p className="ab-booking-note">
                  <i className="fa fa-shield" aria-hidden="true" />
                  <span>
                    No upfront payment required · Zelle, Cash App, Cash &amp; Bank Cards accepted
                  </span>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}
