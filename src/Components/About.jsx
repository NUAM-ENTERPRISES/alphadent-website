import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./About.css";
import about1 from "../assets/about1.jpg";
import whyus from "../assets/whyus.jpg";

const About = () => {
  const aboutTextRef = useRef(null);
  const aboutImageRef = useRef(null);
  const whyChooseSectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          } else {
            entry.target.classList.remove("section-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (aboutTextRef.current) observer.observe(aboutTextRef.current);
    if (aboutImageRef.current) observer.observe(aboutImageRef.current);
    if (whyChooseSectionRef.current) observer.observe(whyChooseSectionRef.current);

    return () => {
      if (aboutTextRef.current) observer.unobserve(aboutTextRef.current);
      if (aboutImageRef.current) observer.unobserve(aboutImageRef.current);
      if (whyChooseSectionRef.current) observer.unobserve(whyChooseSectionRef.current);
    };
  }, []);

  return (
    <div className="about-container">
      {/* Section 1: About Text */}
      <section className="about-us-split">
        {/* Left Column: Text Content */}
        <div className="about-left" ref={aboutTextRef}>
          <h2 className="about-title">About alphadent</h2>
          <p className="about-subtitles">Our Alphadent Dental Clinic</p>
          <p className="about-description">
            Alphadent is dedicated to providing top-quality dental care in a friendly
            and comfortable environment. Our experienced team of dentists and staff
            are committed to helping you achieve a healthy and beautiful smile.
            We offer a wide range of services, from routine cleanings to advanced
            procedures, tailored to meet your individual needs. At Alphadent, your
            oral health is our priority.
          </p>
          <Link to="/about" className="learn-more-btn">LEARN MORE</Link>
        </div>

        {/* Right Column: Image */}
        <div className="about-right" ref={aboutImageRef}>
          <img src={about1} alt="Child smiling during a visit at Alpha Dent Dental Clinic in Nizampet" className="about-image" loading="lazy" />
        </div>
      </section>

      {/* Why Choose Alphadent Section */}
      <section className="why-choose-section" ref={whyChooseSectionRef}>
        <div className="why-choose-content">
          <h2 className="why-choose-title">Why choose alphadent</h2>
          <p className="why-choose-lead">For your smile transformation, with expert care in Nizampet.</p>
          <ul className="why-choose-list">
            <li>Cutting-edge technology for precise, efficient treatment</li>
            <li>Luxury boutique experience in a meticulously designed space</li>
            <li>Expert Diamond+ orthodontists deliver unrivaled care and results</li>
            <li>Certified Invisalign provider for invisible aligners</li>
          </ul>
        </div>
        <div className="why-choose-image-container">
          <img src={whyus} alt="Smile transformation at Alpha Dent Dental Clinic in Nizampet" className="why-choose-image" loading="lazy" />
        </div>
      </section>
         <section className="features-section">
        <div className="features-cards">
          <div className="feature-card">
            <span className="feature-icon">😊</span>
            <h3 className="feature-title">All-Around Comfort</h3>
            <p className="feature-description">
              "That wasn't painful at all" is one of our favorite things to hear. We'll make
              sure you feel completely comfortable with our virtually painless injections
              and calming nitrous options.
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🏠</span>
            <h3 className="feature-title">Just Like Home</h3>
            <p className="feature-description">
              We're a family dental office — and we mean that in more ways than one.
              Our friendly staff is committed to making you feel part of our family
              from day one.
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⭐</span>
            <h3 className="feature-title">Highest Quality Treatment</h3>
            <p className="feature-description">
              You deserve a smile that lasts forever. We stand behind our work by
              providing the highest-quality treatments.
            </p>
          </div>
        </div>
      </section>
    </div>
    
  );
};

export default About;