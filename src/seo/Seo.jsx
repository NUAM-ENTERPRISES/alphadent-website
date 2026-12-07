import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { faqData } from '../Faq/FaqPage';
import { buildFaqSchema, getSeo, localBusinessSchema, websiteSchema } from './seoConfig';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;

    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', 'https://thealphadent.com/app_icon.png');
    setLink('canonical', seo.canonical);

    setJsonLd('schema-local-business', localBusinessSchema);
    setJsonLd('schema-website', websiteSchema);
    setJsonLd('schema-faq', pathname === '/faqs' ? buildFaqSchema(faqData) : null);
  }, [pathname]);

  return null;
};

export default Seo;
