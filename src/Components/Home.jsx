import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import video1 from '../assets/video/video1.mp4'; // ✅ Import local video file
import video3 from '../assets/video/video3.mp4';
import video4 from '../assets/video/video4.mp4';
import video5 from '../assets/video/video5.mp4'

const Home = () => {
  const [slideIndex, setSlideIndex] = useState(1);
  const totalSlides = 4; // Total number of slides

  const plusSlides = (n) => {
    setSlideIndex((prev) => {
      let newIndex = prev + n;
      if (newIndex > totalSlides) newIndex = 1;
      if (newIndex < 1) newIndex = totalSlides;
      return newIndex;
    });
  };

  const currentSlide = (n) => {
    setSlideIndex(n);
  };

  useEffect(() => {
    const autoSlide = setInterval(() => {
      plusSlides(1);
    }, 5000);
    return () => clearInterval(autoSlide);
  }, [slideIndex]);

  return (
    <div className="main-content" id='hero'>
      {[
        { src: video1, label: 'Alpha Dent clinic reception' },
        { src: video5, label: 'Dental care at Alpha Dent' },
        { src: video3, label: 'Smile treatment at Alpha Dent' },
        { src: video4, label: 'Patient care at Alpha Dent Nizampet' },
      ].map((slide, index) => (
        <div
          key={slide.label}
          className="slide"
          style={{ transform: `translateX(${(index - (slideIndex - 1)) * 100}%)` }}
        >
          {slideIndex === index + 1 && (
            <video autoPlay muted loop playsInline preload="metadata" aria-label={slide.label}>
              <source src={slide.src} type="video/mp4" />
            </video>
          )}
          <div className="slide-content">
            {index === 0 ? (
              <h1 className="hero-title">Dental clinic in Nizampet, Hyderabad</h1>
            ) : (
              <p className="hero-title" aria-hidden="true">Dental clinic in Nizampet, Hyderabad</p>
            )}
            <p className="hero-subtitle">Book An Appointment Smile Confident!</p>
            <div className="btn-container">
              <Link to="/book-appointment" className="btn book-appointment">BOOK APPOINTMENT +</Link>
              <Link to="/about" className="btn read-more">READ MORE +</Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation dots (bottom center) */}
      <div className="nav-btns bottom-center">
        <div
          className={`nav-btn ${slideIndex === 1 ? 'active' : ''}`}
          onClick={() => currentSlide(1)}
        ></div>
        <div
          className={`nav-btn ${slideIndex === 2 ? 'active' : ''}`}
          onClick={() => currentSlide(2)}
        ></div>
        <div
          className={`nav-btn ${slideIndex === 3 ? 'active' : ''}`}
          onClick={() => currentSlide(3)}
        ></div>
        <div
          className={`nav-btn ${slideIndex === 4 ? 'active' : ''}`}
          onClick={() => currentSlide(4)}
        ></div>
      </div>

      {/* Left and Right navigation buttons */}
      <div className="nav-btns left-center">
        <div
          className={`nav-btn ${slideIndex === 1 ? 'active' : ''}`}
          onClick={() => plusSlides(-1)}
        ></div>
      </div>
      <div className="nav-btns right-center">
        <div
          className={`nav-btn ${slideIndex === 4 ? 'active' : ''}`}
          onClick={() => plusSlides(1)}
        ></div>
      </div>
    </div>
  );
};

export default Home;