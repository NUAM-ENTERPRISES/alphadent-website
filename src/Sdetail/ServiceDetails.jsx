import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import './S.css';
import services from '../Data/services';
import defaultImg from '../assets/imgg2.png';

const ServiceDetails = () => {
  const { serviceTitle } = useParams();
  const [service, setService] = useState(null);
  const [fadeIn, setFadeIn] = useState(false);
  const [openIndexes, setOpenIndexes] = useState([]);

  useEffect(() => {
    setFadeIn(true);
    window.scrollTo(0, 0);

    const foundService = services.find(
      (s) => s.title.toLowerCase() === decodeURIComponent(serviceTitle).toLowerCase()
    );

    setService(foundService);
  }, [serviceTitle]);

  const toggleFAQ = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (!service) {
    return (
      <div className="service-error">
        <h2>Service Not Found</h2>
        <p>No data found for "<strong>{serviceTitle}</strong>". Please check the link.</p>
      </div>
    );
  }

  const { title, image, descriptions, details } = service;

  return (
    <div className={`service-details-container ${fadeIn ? 'fade-in' : ''}`}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/services">Dental services</Link>
        <span aria-hidden="true"> / </span>
        <span>{title}</span>
      </nav>
      <div className="hero-banner">
        <img src={image || defaultImg} alt={`${title} at Alpha Dent Dental Clinic in Nizampet`} className="hero-img" />
        <div className="hero-text-overlay">
          <h1>{title}</h1>
        </div>
      </div>

      <div className="service-description">
        <h2>{details?.heading || title}</h2>
        <p>{descriptions}</p>
      </div>

      {details?.betweenImage && (
        <div className="service-image-section">
          <img src={details.betweenImage} alt={`${title} treatment at Alpha Dent Dental Clinic`} className="service-image" loading="lazy" />
        </div>
      )}

      {details?.subSections?.length > 0 && (
        <div className="service-subsections">
          {details.subSections.map((section, index) => (
            <div key={index} className="subsection-card slide-in">
              <h3>{section.subheading}</h3>

              {section.paragraph && <p>{section.paragraph}</p>}

              {section.points && (
                <ul className="sub-points">
                  {section.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {details?.galleryImages?.length > 0 && (
        <div className="service-gallery">
          <h2 className="gallery">Gallery</h2>
          <div className="gallery-grid">
            {details.galleryImages.map((img, idx) => (
              <div key={idx} className="gallery-item zoom-in">
                <img src={img || defaultImg} alt={`${title} gallery photo ${idx + 1} at Alpha Dent`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}

     {details?.faq?.length > 0 && (
  <div className="service-faq">
    <h2 className="faq">Frequently Asked Questions</h2>
    {details.faq.map((item, index) => (
      <div key={index} className={`faq-item ${openIndexes.includes(index) ? 'open' : ''}`}>
        <div className="faq-question" onClick={() => toggleFAQ(index)}>
          <h3>{item.question}</h3>
          <span>{openIndexes.includes(index) ? '-' : '+'}</span>
        </div>

        {openIndexes.includes(index) && (
          <div className="faq-answer">
            {item.paragraph && <p>{item.paragraph}</p>}

            {Array.isArray(item.answer) && (
              <ul className="faq-points">
                {item.answer.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            )}

            {!Array.isArray(item.answer) && <p>{item.answer}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <nav className="internal-links" aria-label="Related dental pages">
        <h2>More from Alpha Dent Dental Clinic</h2>
        <ul>
          <li><Link to="/book-appointment">Book an appointment</Link></li>
          <li><Link to="/contact">Contact the clinic</Link></li>
          <li><Link to="/faqs">Dental FAQs</Link></li>
          <li><Link to="/services">All dental services</Link></li>
          {services
            .filter((item) => item.title !== title)
            .slice(0, 4)
            .map((item) => (
              <li key={item.title}>
                <Link to={`/service/details/${encodeURIComponent(item.title)}`}>{item.title}</Link>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
};

export default ServiceDetails;
