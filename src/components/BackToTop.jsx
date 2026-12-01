import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="back-top" style={{ display: visible ? 'block' : 'none' }}>
      <a href="#top" onClick={handleClick} aria-label="Back to top">
        <span>
          <i className="fa fa-angle-double-up" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
