export const SITE_URL = 'https://thealphadent.com';

export const pages = {
  '/': {
    title: 'Dental Clinic in Nizampet',
    description:
      'Looking for a dental clinic in Nizampet, Hyderabad? Visit Alpha Dent for dental implants, root canal treatment, braces, cosmetic dentistry and comprehensive dental care.',
  },
  '/about': {
    title: 'Dental Clinic in Nizampet Hyderabad',
    description:
      "Get to know Alpha Dent Dental Clinic in Nizampet, Hyderabad. Meet the dental team and learn about the clinic's approach to quality dental care.",
  },
  '/contact': {
    title: 'Dentist Contact in Nizampet',
    description:
      'Contact Alpha Dent Dental Clinic in Nizampet, Hyderabad, to enquire about dental treatments, consultations and appointments. Call 9088708870.',
  },
  '/faqs': {
    title: 'Dental FAQs in Nizampet',
    description:
      'Find answers to common dental questions about checkups, teeth whitening, aligners, cosmetic dentistry and general dental care at Alpha Dent.',
  },
  '/services': {
    title: 'Dental Services in Nizampet',
    description:
      'Explore dental services at Alpha Dent in Nizampet, Hyderabad, including implants, root canal treatment, aligners, teeth whitening and cosmetic dentistry.',
  },
  '/book-appointment': {
    title: 'Book a Dental Appointment in Nizampet',
    description:
      'Book a dental appointment at Alpha Dent Dental Clinic in Nizampet, Hyderabad for checkups, implants, root canal treatment and cosmetic dentistry.',
  },
  '/confirmation': {
    title: 'Appointment Confirmation | Alpha Dent',
    description: 'Your appointment request at Alpha Dent Dental Clinic in Nizampet has been received.',
    noindex: true,
  },
};

export const serviceSeo = {
  'Dental Health Review': {
    title: 'Dental Checkup in Nizampet',
    description:
      'Book a dental checkup in Nizampet at Alpha Dent. Get a comprehensive dental examination and personalized guidance for maintaining oral health.',
  },
  'Dental Implants': {
    title: 'Dental Implants in Nizampet',
    description:
      'Looking for dental implants in Nizampet? Explore tooth replacement options at Alpha Dent and book a consultation with the dental team.',
  },
  'General Dentistry': {
    title: 'General Dentist in Nizampet',
    description:
      'Need a general dentist in Nizampet? Alpha Dent offers dental checkups, preventive care and general dental treatments for your oral health.',
  },
  'Cosmetic and Smile makeover': {
    title: 'Cosmetic Dentistry in Nizampet',
    description:
      'Enhance your smile with cosmetic dentistry in Nizampet. Explore smile makeovers, veneers, teeth whitening and other cosmetic dental treatments at Alpha Dent.',
  },
  'Oral Surgery': {
    title: 'Oral Surgery in Nizampet',
    description:
      'Looking for oral surgery in Nizampet? Explore dental surgical treatments at Alpha Dent with a focus on patient comfort and care.',
  },
  'Aligner (Invisalign Provider)': {
    title: 'Clear Aligners in Nizampet',
    description:
      'Looking for clear aligners in Nizampet? Explore teeth-straightening options and Invisalign treatment at Alpha Dent.',
  },
  'Pediatric Dentistry': {
    title: 'Pediatric Dentist in Nizampet',
    description:
      'Looking for a pediatric dentist in Nizampet? Alpha Dent provides dental care for children in a comfortable and friendly environment.',
  },
  'Teeth whitening': {
    title: 'Teeth Whitening in Nizampet',
    description:
      'Get professional teeth whitening in Nizampet at Alpha Dent. Explore treatment options to improve tooth discoloration and brighten your smile.',
  },
  Laser: {
    title: 'Laser Dentistry in Hyderabad',
    description:
      'Explore laser dentistry in Hyderabad at Alpha Dent. Discover modern laser-based dental treatment options for different oral health needs.',
  },
  'Full Mouth Rehabilitation': {
    title: 'Full Mouth Rehabilitation in Hyderabad',
    description:
      'Explore full mouth rehabilitation in Hyderabad at Alpha Dent. Discover personalized dental restoration options to improve oral function and your smile.',
  },
  'Painless root canal treatment': {
    title: 'Root Canal Treatment in Nizampet',
    description:
      'Looking for root canal treatment in Nizampet? Visit Alpha Dent for professional evaluation and personalized root canal care.',
  },
  'Crowns and Bridges': {
    title: 'Crowns and Bridges in Nizampet',
    description:
      'Looking for dental crowns and bridges in Nizampet? Explore tooth restoration options at Alpha Dent to restore your smile and dental function.',
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Alphadent dental clinic',
  image: `${SITE_URL}/app_icon.png`,
  '@id': `${SITE_URL}/#clinic`,
  url: `${SITE_URL}/`,
  telephone: '9088708870',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nizampet village',
    addressLocality: 'Hyderabad',
    postalCode: '500090',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.5182992,
    longitude: 78.3870668,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: ['https://www.instagram.com/thealphadent/?__pwa=1', `${SITE_URL}/`],
};

export const websiteSchema = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: 'Alphadent dental clinic',
  url: `${SITE_URL}/`,
};

export function buildFaqSchema(faqData) {
  const mainEntity = Object.values(faqData).flatMap((items) =>
    items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  };
}

export function getSeo(pathname) {
  const page = pages[pathname];
  if (page) {
    const path = pathname === '/' ? '/' : pathname;
    return { ...page, canonical: `${SITE_URL}${path}` };
  }

  const serviceMatch = pathname.match(/^\/service\/details\/(.+)$/);
  if (serviceMatch) {
    const decoded = decodeURIComponent(serviceMatch[1]);
    const key = Object.keys(serviceSeo).find((name) => name.toLowerCase() === decoded.toLowerCase());
    if (key) {
      return {
        ...serviceSeo[key],
        canonical: `${SITE_URL}/service/details/${encodeURIComponent(key)}`,
      };
    }
  }

  return {
    title: 'Alpha Dent Dental Clinic in Nizampet',
    description:
      'Alpha Dent Dental Clinic in Nizampet, Hyderabad provides dental implants, root canal treatment, aligners and cosmetic dentistry.',
    canonical: `${SITE_URL}${pathname}`,
  };
}
