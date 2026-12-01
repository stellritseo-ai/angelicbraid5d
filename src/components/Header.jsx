import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_INFO } from '../data/siteData';
import '../styles/header.css';

const NAV_ITEMS = [
  { to: '/home', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/portfolios', label: 'Gallery' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact Us' },
];

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20.69 20.69" aria-hidden="true">
      <path
        d="M7.58,1.562c1.1-.051,1.455-.062,4.265-.062s3.162.012,4.264.062a7.613,7.613,0,0,1,2.513.481,5.3,5.3,0,0,1,3.025,3.025,7.608,7.608,0,0,1,.482,2.511c.051,1.105.062,1.457.062,4.266s-.012,3.162-.062,4.265a7.584,7.584,0,0,1-.482,2.511,5.281,5.281,0,0,1-3.025,3.025,7.608,7.608,0,0,1-2.511.482c-1.1.051-1.456.062-4.266.062s-3.162-.012-4.265-.062a7.584,7.584,0,0,1-2.511-.482,5.287,5.287,0,0,1-3.026-3.025,7.635,7.635,0,0,1-.481-2.511c-.051-1.105-.062-1.457-.062-4.266s.012-3.162.062-4.264a7.613,7.613,0,0,1,.481-2.513A5.075,5.075,0,0,1,3.237,3.236,5.071,5.071,0,0,1,5.068,2.043a7.635,7.635,0,0,1,2.511-.481Zm8.445,1.862c-1.091-.05-1.418-.06-4.18-.06s-3.089.01-4.18.06a5.718,5.718,0,0,0-1.921.356A3.416,3.416,0,0,0,3.781,5.743a5.718,5.718,0,0,0-.356,1.921c-.05,1.091-.06,1.418-.06,4.18s.01,3.089.06,4.18a5.718,5.718,0,0,0,.356,1.921A3.416,3.416,0,0,0,5.743,19.91a5.718,5.718,0,0,0,1.921.356c1.091.05,1.417.06,4.18.06s3.089-.01,4.18-.06a5.718,5.718,0,0,0,1.921-.356,3.416,3.416,0,0,0,1.963-1.963,5.718,5.718,0,0,0,.356-1.921c.05-1.091.06-1.418.06-4.18s-.01-3.089-.06-4.18a5.718,5.718,0,0,0-.356-1.921,3.416,3.416,0,0,0-1.963-1.963,5.718,5.718,0,0,0-1.921-.356Zm-5.5,11.61a3.452,3.452,0,1,0-2.129-3.189,3.451,3.451,0,0,0,2.129,3.189ZM8.085,8.085a5.317,5.317,0,1,1,0,7.52,5.317,5.317,0,0,1,0-7.52ZM18.342,7.32a1.257,1.257,0,1,0-1.752-.026,1.257,1.257,0,0,0,1.752.026Z"
        transform="translate(-1.5 -1.5)"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17.931 20.69" aria-hidden="true">
      <path
        d="M19.07,5.55a4.711,4.711,0,0,1-.407-.237,5.726,5.726,0,0,1-1.045-.888,4.925,4.925,0,0,1-1.179-2.432h0a2.955,2.955,0,0,1-.046-.867H12.842v13.74c0,.184,0,.367-.007.547,0,.022,0,.042,0,.067a.117.117,0,0,1,0,.03v.008a3.016,3.016,0,0,1-1.517,2.394A2.966,2.966,0,0,1,9.84,18.3a3.017,3.017,0,0,1,0-6.035,2.969,2.969,0,0,1,.923.147l0-3.619a6.6,6.6,0,0,0-5.087,1.49A6.972,6.972,0,0,0,4.16,12.159a6.5,6.5,0,0,0-.784,2.985A7.04,7.04,0,0,0,3.757,17.5v.009a6.926,6.926,0,0,0,.965,1.759,7.223,7.223,0,0,0,1.539,1.453v-.009l.008.009A6.654,6.654,0,0,0,9.9,21.814a6.433,6.433,0,0,0,2.692-.595,6.755,6.755,0,0,0,2.186-1.643,6.832,6.832,0,0,0,1.192-1.98,7.409,7.409,0,0,0,.428-2.264V8.042c.043.026.618.405.618.405a8.209,8.209,0,0,0,2.118.875,12.224,12.224,0,0,0,2.173.3V6.093a4.61,4.61,0,0,1-2.233-.542Z"
        transform="translate(-3.371 -1.125)"
      />
    </svg>
  );
}

export default function Header() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);

  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  const currentPath = location.pathname === '/' ? '/home' : location.pathname;
  const isActive = (path) => currentPath === path;

  // Open / close scroll-snap modal <dialog> drawer
  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || drawer.open) return;

    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const closeDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || !drawer.open) return;

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, []);

  // Close drawer immediately on route navigation
  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer?.open) {
      drawer.close();
      setDrawerOpen(false);
    }
  }, [location.pathname]);

  // Observe drawer sheet visibility + backdrop fade fallback for browsers without scroll-driven animations
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return undefined;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio >= 0.99 && drawer.open) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    const handleNativeClose = () => {
      setDrawerOpen(false);
    };

    drawer.addEventListener('cancel', handleCancel);
    drawer.addEventListener('close', handleNativeClose);

    let cleanupScrollFallback;
    if (!CSS.supports('animation-timeline: scroll()')) {
      const handleScroll = () => {
        const sheetWidth = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheetWidth));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      };
      scroller.addEventListener('scroll', handleScroll, { passive: true });
      cleanupScrollFallback = () => scroller.removeEventListener('scroll', handleScroll);
    }

    return () => {
      observer.disconnect();
      drawer.removeEventListener('cancel', handleCancel);
      drawer.removeEventListener('close', handleNativeClose);
      if (cleanupScrollFallback) cleanupScrollFallback();
    };
  }, [closeDrawer]);

  return (
    <>
      <header className="ab-site-header">
        {/* Top Utility Bar */}
        <div className="ab-topbar">
          <div className="ab-container">
            <div className="ab-topbar-inner">
              <div className="ab-topbar-left">
                <p className="ab-topbar-item">
                  <span className="ab-topbar-dot" aria-hidden="true" />
                  Welcome To Angelic Braids 5D
                </p>
                <span className="ab-topbar-sep" aria-hidden="true" />
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="ab-topbar-item"
                  title="Call Angelic Braids 5D"
                >
                  <i className="fa fa-phone ab-topbar-icon" aria-hidden="true" />
                  {SITE_INFO.phone}
                </a>
                <span className="ab-topbar-sep ab-topbar-sep-hours" aria-hidden="true" />
                <p className="ab-topbar-item ab-topbar-hours">
                  <i className="fa fa-clock-o ab-topbar-icon" aria-hidden="true" />
                  Mon – Sat: 7am – 7pm
                </p>
              </div>

              {/* Mobile quick call / text actions */}
              <div className="ab-mobile-quick-actions">
                <a
                  className="ab-quick-chip"
                  href={`tel:${SITE_INFO.phone}`}
                  title="Click To Call"
                >
                  <i className="fa fa-phone" aria-hidden="true" />
                  Call
                </a>
                <a
                  className="ab-quick-chip"
                  href={`sms:${SITE_INFO.phone}`}
                  title="Tap To Text"
                >
                  <i className="fa fa-comments" aria-hidden="true" />
                  Text
                </a>
              </div>

              <div className="ab-topbar-right">
                <span className="ab-topbar-follow">Follow Us</span>
                <ul className="ab-topbar-socials">
                  <li>
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ab-social-pill"
                      aria-label="Follow Angelic Braids 5D on Instagram"
                    >
                      <InstagramIcon />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_INFO.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ab-social-pill"
                      aria-label="Follow Angelic Braids 5D on TikTok"
                    >
                      <TikTokIcon />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar (In-flow, cleanly separated from banner below) */}
        <div className="ab-navbar-main">
          <div className="ab-container">
            <div className="ab-nav-row">
              <Link to="/home" className="ab-brand" aria-label="Angelic Braids 5D Home">
                <img
                  src="/images/angelic-logo.png"
                  alt="Angelic Braids 5D"
                  className="ab-brand-logo"
                />
              </Link>

              <nav className="ab-primary-nav" aria-label="Primary">
                <ul className="ab-nav-list">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="ab-nav-link"
                        aria-current={isActive(item.to) ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link to="/free-estimate" className="ab-cta-btn">
                  <i className="fa fa-calendar-check-o" aria-hidden="true" />
                  <span>Book Now</span>
                </Link>
              </nav>

              <button
                type="button"
                className="ab-menu-trigger"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="ab-mobile-drawer"
                onClick={openDrawer}
              >
                <span className="ab-hamburger" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="ab-menu-trigger-label">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Native <dialog> Swipeable Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="ab-mobile-drawer"
        className="ab-drawer"
        aria-label="Site navigation"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="ab-drawer-scroller">
          <div ref={sheetRef} className="ab-drawer-sheet">
            <div className="ab-drawer-header">
              <Link to="/home" className="ab-brand" onClick={closeDrawer}>
                <img
                  src="/images/angelic-logo.png"
                  alt="Angelic Braids 5D"
                  className="ab-drawer-logo"
                />
              </Link>
              <button
                type="button"
                className="ab-drawer-close"
                aria-label="Close navigation menu"
                autoFocus
                onClick={closeDrawer}
              >
                <i className="fa fa-times" aria-hidden="true" />
              </button>
            </div>

            <nav className="ab-drawer-nav" aria-label="Mobile navigation">
              <ul className="ab-drawer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="ab-drawer-link"
                      aria-current={isActive(item.to) ? 'page' : undefined}
                      onClick={closeDrawer}
                    >
                      <span>{item.label}</span>
                      <i className="fa fa-angle-right ab-drawer-chevron" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/free-estimate"
                    className="ab-drawer-link"
                    aria-current={isActive('/free-estimate') ? 'page' : undefined}
                    onClick={closeDrawer}
                  >
                    <span>Free Estimate</span>
                    <i className="fa fa-angle-right ab-drawer-chevron" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="ab-drawer-footer">
              <div className="ab-drawer-actions">
                <a className="ab-drawer-action-btn" href={`tel:${SITE_INFO.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a className="ab-drawer-action-btn" href={`sms:${SITE_INFO.phone}`}>
                  <i className="fa fa-comments" aria-hidden="true" />
                  <span>Text Us</span>
                </a>
              </div>

              <Link
                to="/free-estimate"
                className="ab-cta-btn ab-drawer-cta"
                onClick={closeDrawer}
              >
                <i className="fa fa-calendar-check-o" aria-hidden="true" />
                <span>Book An Appointment</span>
              </Link>

              <div className="ab-drawer-meta">
                <p>{SITE_INFO.address}</p>
                <p>Mon – Sat: 7am – 7pm · Sun: By Appointment</p>
                <div className="ab-drawer-socials">
                  <a
                    href={SITE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ab-social-pill"
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={SITE_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ab-social-pill"
                    aria-label="TikTok"
                  >
                    <TikTokIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>

      {/* Refined Floating Social Share Widget */}
      <div
        className={`ab-floating-social${socialOpen ? ' is-open' : ''}`}
        onMouseEnter={() => setSocialOpen(true)}
        onMouseLeave={() => setSocialOpen(false)}
      >
        <button
          type="button"
          className="ab-floating-trigger"
          aria-label="Toggle social media links"
          aria-expanded={socialOpen}
          onClick={() => setSocialOpen((prev) => !prev)}
        >
          <i className="fa fa-share-alt" aria-hidden="true" />
        </button>
        <ul className="ab-floating-links">
          <li>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ab-floating-link is-instagram"
              aria-label="Angelic Braids 5D on Instagram"
            >
              <InstagramIcon />
            </a>
          </li>
          <li>
            <a
              href={SITE_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ab-floating-link is-tiktok"
              aria-label="Angelic Braids 5D on TikTok"
            >
              <TikTokIcon />
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
