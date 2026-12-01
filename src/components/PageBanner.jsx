import { Link } from 'react-router-dom';

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  currentPage,
}) {
  return (
    <section className="ab-page-hero">
      <div className="ab-container">
        <div className="ab-page-hero-inner wow fadeInUp">
          <nav className="ab-breadcrumb" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span className="ab-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{currentPage}</span>
          </nav>

          {eyebrow && <span className="ab-eyebrow ab-eyebrow-light">{eyebrow}</span>}

          <h1 className="ab-page-hero-title">
            {title} {highlight && <span>{highlight}</span>}
          </h1>

          {subtitle && <p className="ab-page-hero-sub">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
