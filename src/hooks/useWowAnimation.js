import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useWowAnimation() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.wow'));
    if (!elements.length) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('animated'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.visibility = 'visible';
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('animated')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);
}
