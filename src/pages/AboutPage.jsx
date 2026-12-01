import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { SITE_INFO } from '../data/siteData';

const SALON_VALUES = [
  {
    icon: 'fa-scissors',
    title: 'Precision Artistry',
    description:
      'Every parting, braid, and twist is crafted with gentle tension and meticulous attention to detail for long-lasting, head-turning results.',
  },
  {
    icon: 'fa-comments-o',
    title: 'Free Consultations',
    description:
      'We offer complimentary estimates and personalized style advice tailored to your hair texture, lifestyle, and desired look.',
  },
  {
    icon: 'fa-users',
    title: 'Women, Men & Children',
    description:
      'From classic cornrows and knotless box braids to butterfly locs and kids’ styles, everyone in the family is welcome at our salon.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Story"
        title="About"
        highlight="Angelic Braids 5D"
        subtitle="A decade of hair braiding mastery, personalized consultations, and warm luxury care in Randallstown, Maryland."
        currentPage="About Us"
      />

      <section className="ab-page-section">
        <div className="ab-container">
          <div className="ab-about-grid">
            <div className="ab-about-media wow fadeInLeft">
              <div className="ab-about-photo">
                <img
                  src="/images/about-banner.png"
                  alt="About Angelic Braids 5D salon"
                  loading="lazy"
                />
              </div>
              <div className="ab-welcome-badge">
                <span className="ab-welcome-badge-num">10+</span>
                <div className="ab-welcome-badge-text">
                  Years of Expertise
                  <span>Randallstown, MD</span>
                </div>
              </div>
            </div>

            <div className="ab-about-story-card wow fadeInUp">
              <span className="ab-eyebrow">Welcome</span>
              <h2 className="ab-heading">
                Where Braiding Is <span>An Art Form</span>
              </h2>
              <p>
                Welcome to Angelic Braids 5D, where braiding isn&apos;t just a service—it&apos;s an
                art form. With a decade of expertise serving Randallstown, Maryland, and its
                neighboring areas, we pride ourselves on our commitment to excellence and
                creativity. At Angelic Braids 5D, we offer free estimates and consultations because
                we believe every client deserves personalized attention and expert advice tailored
                to their unique needs.
              </p>
              <p>
                Our skilled team specializes in an extensive array of braiding styles for women,
                men, and children. Whether you&apos;re looking for classic box braids, intricate
                twists like Senegalese or Marley, or modern styles like soft locs or invisible
                braids, we&apos;ve got you covered. From traditional techniques like French
                braiding to innovative designs like butterfly twists, our artists bring passion and
                precision to every appointment. Plus, we provide hair for select styles, ensuring
                you get the perfect look from start to finish. At Angelic Braids 5D, we&apos;re
                more than just a braiding company—we&apos;re your partners in achieving stunning,
                head-turning hairstyles that reflect your unique personality and style.
              </p>

              <div className="ab-welcome-actions">
                <Link to="/services" className="ab-btn ab-btn-primary">
                  <span>Explore Services</span>
                  <i className="fa fa-arrow-right" aria-hidden="true" />
                </Link>
                <a href={`tel:${SITE_INFO.phone}`} className="ab-btn ab-btn-outline-dark">
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="ab-values-grid">
            {SALON_VALUES.map((val) => (
              <article key={val.title} className="ab-value-card wow fadeInUp">
                <span className="ab-value-icon" aria-hidden="true">
                  <i className={`fa ${val.icon}`} />
                </span>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </article>
            ))}
          </div>

          <div className="ab-cta-banner wow fadeInUp">
            <div className="ab-cta-banner-copy">
              <h3>Ready for Your Next Signature Style?</h3>
              <p>
                Book your appointment or complimentary consultation today — hair is provided for
                select styles.
              </p>
            </div>
            <div className="ab-cta-banner-actions">
              <Link to="/free-estimate" className="ab-btn ab-btn-glass">
                <i className="fa fa-calendar-check-o" aria-hidden="true" />
                <span>Book An Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
