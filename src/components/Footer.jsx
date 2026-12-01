import { SITE_INFO } from '../data/siteData';

const PAYMENT_METHODS = ['Zelle', 'Cash App', 'Cash', 'Bank Cards'];

export default function Footer() {
  return (
    <footer className="ab-footer">
      <div className="ab-container">
        <div className="ab-footer-grid">
          <div className="wow fadeInUp">
            <h3 className="ab-footer-title">
              Welcome to <span>Angelic Braids 5D</span>
            </h3>
            <p className="ab-footer-about">
              Elevate your style with Angelic Braids 5D — a decade of transforming hair into art.
              For a complimentary consultation, reach out anytime. Our dedicated team is ready to
              assist with any questions or inquiries. Simply dial {SITE_INFO.phone} and let us bring
              your hair dreams to life. Trust Angelic Braids 5D to craft a personalized and
              exquisite look for you.
            </p>
            <div className="ab-footer-socials">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ab-social-pill"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20.69 20.69" aria-hidden="true">
                  <path
                    d="M7.58,1.562c1.1-.051,1.455-.062,4.265-.062s3.162.012,4.264.062a7.613,7.613,0,0,1,2.513.481,5.3,5.3,0,0,1,3.025,3.025,7.608,7.608,0,0,1,.482,2.511c.051,1.105.062,1.457.062,4.266s-.012,3.162-.062,4.265a7.584,7.584,0,0,1-.482,2.511,5.281,5.281,0,0,1-3.025,3.025,7.608,7.608,0,0,1-2.511.482c-1.1.051-1.456.062-4.266.062s-3.162-.012-4.265-.062a7.584,7.584,0,0,1-2.511-.482,5.287,5.287,0,0,1-3.026-3.025,7.635,7.635,0,0,1-.481-2.511c-.051-1.105-.062-1.457-.062-4.266s.012-3.162.062-4.264a7.613,7.613,0,0,1,.481-2.513A5.075,5.075,0,0,1,3.237,3.236,5.071,5.071,0,0,1,5.068,2.043a7.635,7.635,0,0,1,2.511-.481Zm8.445,1.862c-1.091-.05-1.418-.06-4.18-.06s-3.089.01-4.18.06a5.718,5.718,0,0,0-1.921.356A3.416,3.416,0,0,0,3.781,5.743a5.718,5.718,0,0,0-.356,1.921c-.05,1.091-.06,1.418-.06,4.18s.01,3.089.06,4.18a5.718,5.718,0,0,0,.356,1.921A3.416,3.416,0,0,0,5.743,19.91a5.718,5.718,0,0,0,1.921.356c1.091.05,1.417.06,4.18.06s3.089-.01,4.18-.06a5.718,5.718,0,0,0,1.921-.356,3.416,3.416,0,0,0,1.963-1.963,5.718,5.718,0,0,0,.356-1.921c.05-1.091.06-1.418.06-4.18s-.01-3.089-.06-4.18a5.718,5.718,0,0,0-.356-1.921,3.416,3.416,0,0,0-1.963-1.963,5.718,5.718,0,0,0-1.921-.356Zm-5.5,11.61a3.452,3.452,0,1,0-2.129-3.189,3.451,3.451,0,0,0,2.129,3.189ZM8.085,8.085a5.317,5.317,0,1,1,0,7.52,5.317,5.317,0,0,1,0-7.52ZM18.342,7.32a1.257,1.257,0,1,0-1.752-.026,1.257,1.257,0,0,0,1.752.026Z"
                    transform="translate(-1.5 -1.5)"
                  />
                </svg>
              </a>
              <a
                href={SITE_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ab-social-pill"
                aria-label="TikTok"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17.931 20.69" aria-hidden="true">
                  <path
                    d="M19.07,5.55a4.711,4.711,0,0,1-.407-.237,5.726,5.726,0,0,1-1.045-.888,4.925,4.925,0,0,1-1.179-2.432h0a2.955,2.955,0,0,1-.046-.867H12.842v13.74c0,.184,0,.367-.007.547,0,.022,0,.042,0,.067a.117.117,0,0,1,0,.03v.008a3.016,3.016,0,0,1-1.517,2.394A2.966,2.966,0,0,1,9.84,18.3a3.017,3.017,0,0,1,0-6.035,2.969,2.969,0,0,1,.923.147l0-3.619a6.6,6.6,0,0,0-5.087,1.49A6.972,6.972,0,0,0,4.16,12.159a6.5,6.5,0,0,0-.784,2.985A7.04,7.04,0,0,0,3.757,17.5v.009a6.926,6.926,0,0,0,.965,1.759,7.223,7.223,0,0,0,1.539,1.453v-.009l.008.009A6.654,6.654,0,0,0,9.9,21.814a6.433,6.433,0,0,0,2.692-.595,6.755,6.755,0,0,0,2.186-1.643,6.832,6.832,0,0,0,1.192-1.98,7.409,7.409,0,0,0,.428-2.264V8.042c.043.026.618.405.618.405a8.209,8.209,0,0,0,2.118.875,12.224,12.224,0,0,0,2.173.3V6.093a4.61,4.61,0,0,1-2.233-.542Z"
                    transform="translate(-3.371 -1.125)"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="ab-footer-hours-box wow fadeInUp">
            <div className="ab-footer-info-block">
              <h4 className="ab-footer-heading">Our Doors Are Open</h4>
              <p>Monday – Saturday: 7 am – 7 pm</p>
              <p>Sunday: By Appointment</p>
            </div>
            <div className="ab-footer-info-block">
              <h4 className="ab-footer-heading">We Accept</h4>
              <div className="ab-footer-payments">
                {PAYMENT_METHODS.map((method) => (
                  <span key={method} className="ab-payment-tag">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="wow fadeInUp">
            <h4 className="ab-footer-heading">Contact Us</h4>
            <ul className="ab-footer-contact-list">
              <li className="ab-footer-contact-item">
                <span className="ab-footer-icon-badge" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28.941 28.993">
                    <path
                      d="M19.789,6.639a6.423,6.423,0,0,1,5.075,5.075M19.789,1.5A11.562,11.562,0,0,1,30,11.7M28.718,21.952v3.854a2.569,2.569,0,0,1-2.8,2.569A25.424,25.424,0,0,1,14.83,24.432a25.052,25.052,0,0,1-7.708-7.708A25.424,25.424,0,0,1,3.178,5.585a2.569,2.569,0,0,1,2.557-2.8H9.589a2.569,2.569,0,0,1,2.569,2.21,16.5,16.5,0,0,0,.9,3.61,2.569,2.569,0,0,1-.578,2.711l-1.632,1.632a20.555,20.555,0,0,0,7.708,7.708l1.632-1.632a2.569,2.569,0,0,1,2.711-.578,16.5,16.5,0,0,0,3.61.9A2.569,2.569,0,0,1,28.718,21.952Z"
                      transform="translate(-2.167 -0.396)"
                      fill="none"
                      stroke="#FE6DC6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
                <div className="ab-footer-contact-text">
                  <span className="ab-footer-contact-label">Phone Number</span>
                  <a href={`tel:${SITE_INFO.phone}`} className="ab-footer-contact-val">
                    {SITE_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="ab-footer-contact-item">
                <span className="ab-footer-icon-badge" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 24">
                    <path
                      d="M30,6H6A3,3,0,0,0,3.015,9L3,27a3.009,3.009,0,0,0,3,3H30a3.009,3.009,0,0,0,3-3V9A3.009,3.009,0,0,0,30,6Zm0,6L18,19.5,6,12V9l12,7.5L30,9Z"
                      transform="translate(-3 -6)"
                      fill="#FE6DC6"
                    />
                  </svg>
                </span>
                <div className="ab-footer-contact-text">
                  <span className="ab-footer-contact-label">Email Address</span>
                  <a href={`mailto:${SITE_INFO.email}`} className="ab-footer-contact-val">
                    {SITE_INFO.email}
                  </a>
                </div>
              </li>

              <li className="ab-footer-contact-item">
                <span className="ab-footer-icon-badge" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29.456 25.796">
                    <path
                      d="M20.864,6.137c0,2.792-3.738,7.768-5.38,9.819a.962.962,0,0,1-1.514,0c-1.642-2.051-5.38-7.026-5.38-9.819a6.137,6.137,0,1,1,12.273,0Zm.409,4.112c.179-.353.343-.706.491-1.053.026-.061.051-.128.077-.189l5.932-2.373a1.226,1.226,0,0,1,1.682,1.14V21.621a1.234,1.234,0,0,1-.772,1.14l-7.41,2.961ZM7.037,7.072a9.707,9.707,0,0,0,.655,2.122c.148.348.312.7.491,1.053V23.1l-6.5,2.6A1.226,1.226,0,0,1,0,24.567V10.719a1.234,1.234,0,0,1,.772-1.14l6.27-2.506Zm9.726,9.905c.711-.89,1.826-2.337,2.874-3.938V25.789L9.819,22.981V13.04c1.048,1.6,2.163,3.048,2.874,3.938a2.6,2.6,0,0,0,4.071,0Zm-2.035-9.2a2.046,2.046,0,1,0-2.046-2.046A2.046,2.046,0,0,0,14.728,7.773Z"
                      fill="#FE6DC6"
                    />
                  </svg>
                </span>
                <div className="ab-footer-contact-text">
                  <span className="ab-footer-contact-label">Address</span>
                  <span className="ab-footer-contact-val">{SITE_INFO.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
