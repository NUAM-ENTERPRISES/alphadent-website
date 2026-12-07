import React, { useEffect, useRef, useMemo } from 'react';
import './Gallery.css';
import aligners from '../assets/aligners.jpg';
import healthreview from '../assets/healthreview.jpg';
import implants from '../assets/implants-.jpg';
import general from '../assets/general.jpg';
import cosmetic from '../assets/cosmetic.jpg';
import pedia from '../assets/pedia.jpg';
import surgery from '../assets/surgery.jpg';
import whitening from '../assets/whitening.jpg';
import lasers from '../assets/lasers.jpg';
import rehab from '../assets/rehab.jpg';
import rootcanal from '../assets/rootcanal.jpg';

const Gallery = () => {
  const galleryRef = useRef(null);
  const intervalRef = useRef(null);

  const cards = useMemo(() => [
    { image: aligners, alt: 'Clear aligners at Alpha Dent Dental Clinic in Nizampet' },
    { image: healthreview, alt: 'Dental checkup at Alpha Dent Dental Clinic in Nizampet' },
    { image: implants, alt: 'Dental implants at Alpha Dent Dental Clinic in Nizampet' },
    { image: general, alt: 'General dentistry at Alpha Dent Dental Clinic in Nizampet' },
    { image: cosmetic, alt: 'Cosmetic dentistry smile makeover at Alpha Dent' },
    { image: pedia, alt: 'Pediatric dentistry for children at Alpha Dent' },
    { image: surgery, alt: 'Oral surgery care at Alpha Dent Dental Clinic' },
    { image: whitening, alt: 'Teeth whitening at Alpha Dent Dental Clinic in Nizampet' },
    { image: lasers, alt: 'Laser dentistry at Alpha Dent in Hyderabad' },
    { image: rehab, alt: 'Full mouth rehabilitation at Alpha Dent Dental Clinic' },
    { image: rootcanal, alt: 'Root canal treatment at Alpha Dent Dental Clinic in Nizampet' },
    // { image: img12, alt: 'Gallery Image 12' },
  ], []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const cardWidth = gallery.children[0]?.offsetWidth + 20; // Card width + gap
    let scrollPosition = 0;
    const totalWidth = cardWidth * cards.length;

    const scroll = () => {
      scrollPosition += cardWidth;
      if (scrollPosition >= totalWidth) {
        scrollPosition = 0;
        gallery.style.transition = 'none';
        gallery.style.transform = `translateX(0px)`;
        setTimeout(() => {
          gallery.style.transition = 'transform 0.5s ease';
        }, 50);
      } else {
        gallery.style.transform = `translateX(-${scrollPosition}px)`;
      }
    };

    intervalRef.current = setInterval(scroll, 3000);

    const pauseScroll = () => clearInterval(intervalRef.current);
    const resumeScroll = () => intervalRef.current = setInterval(scroll, 3000);

    gallery.addEventListener('mouseenter', pauseScroll);
    gallery.addEventListener('mouseleave', resumeScroll);

    return () => {
      clearInterval(intervalRef.current);
      gallery.removeEventListener('mouseenter', pauseScroll);
      gallery.removeEventListener('mouseleave', resumeScroll);
    };
  }, [cards]);

  return (
    <section className="gallery-section">
      <h2 className="gallery-title">Our Gallery</h2>
      <div className="gallery-container">
        <div className="gallery-track" ref={galleryRef}>
          {cards.map((card, index) => (
            <div className="gallery-card" key={index}>
              <img src={card.image} alt={card.alt} className="gallery-image" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
