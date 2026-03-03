import { useEffect } from 'react';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://credspy.com';
const SITE_NAME = 'CredSpy';

function setMetaTag(nameOrProp, content, attr = 'name') {
  const selector = attr === 'property' ? `meta[property="${nameOrProp}"]` : `meta[name="${nameOrProp}"]`;
  let meta = document.querySelector(selector);
  if (!meta) {
    meta = document.createElement('meta');
    if (attr === 'property') meta.setAttribute('property', nameOrProp);
    else meta.setAttribute('name', nameOrProp);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function setLinkTag(rel, href) {
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

export default function SeoHead({
  title,
  description,
  image,
  type = 'website',
  card,
  seoMeta,
  siteName = SITE_NAME,
}) {
  const metaTitle = seoMeta?.metaTitle || title;
  const metaDesc = seoMeta?.metaDescription || description;
  const ogTitle = seoMeta?.ogTitle || metaTitle;
  const ogDesc = seoMeta?.ogDescription || metaDesc;
  const ogImg = seoMeta?.ogImage || image;
  const twTitle = seoMeta?.twitterTitle || metaTitle;
  const twDesc = seoMeta?.twitterDescription || metaDesc;
  const twImg = seoMeta?.twitterImage || ogImg;
  const canonical = seoMeta?.canonicalUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const robots = seoMeta?.robots;
  const schemaEnabled = seoMeta?.schemaEnabled !== false;

  useEffect(() => {
    const prevTitle = document.title;
    const prevDesc = document.querySelector('meta[name="description"]')?.getAttribute('content');
    const prevRobots = document.querySelector('meta[name="robots"]')?.getAttribute('content');
    const prevCanonical = document.querySelector('link[rel="canonical"]')?.href;

    if (metaTitle) document.title = `${metaTitle} | ${siteName}`;
    if (metaDesc) setMetaTag('description', metaDesc);
    if (ogTitle) setMetaTag('og:title', ogTitle, 'property');
    if (ogDesc) setMetaTag('og:description', ogDesc, 'property');
    if (twTitle) setMetaTag('twitter:title', twTitle, 'name');
    if (twDesc) setMetaTag('twitter:description', twDesc, 'name');
    const imgUrl = ogImg ? (ogImg.startsWith('http') ? ogImg : `${SITE_URL}${ogImg}`) : null;
    if (imgUrl) {
      setMetaTag('og:image', imgUrl, 'property');
      setMetaTag('twitter:image', imgUrl, 'name');
    }
    setMetaTag('og:type', type, 'property');
    setMetaTag('og:url', typeof window !== 'undefined' ? window.location.href : '', 'property');
    if (canonical) setLinkTag('canonical', canonical);
    if (robots) setMetaTag('robots', robots === 'noindex' ? 'noindex, nofollow' : 'index, follow');

    return () => {
      document.title = prevTitle || `CredSpy – Best Credit Cards & Offers`;
      if (prevDesc) setMetaTag('description', prevDesc);
      if (prevRobots) setMetaTag('robots', prevRobots);
      if (prevCanonical) setLinkTag('canonical', prevCanonical);
    };
  }, [metaTitle, metaDesc, ogTitle, ogDesc, twTitle, twDesc, ogImg, type, canonical, robots, siteName]);

  const showProductSchema = card && type === 'product' && schemaEnabled;
  if (showProductSchema) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: card.title,
      description: card.description || '',
      image: card.image ? (card.image.startsWith('http') ? card.image : `${SITE_URL}${card.image}`) : undefined,
      brand: card.bank ? { '@type': 'Brand', name: card.bank } : undefined,
      offers: card.applyLink ? { '@type': 'Offer', url: card.applyLink } : undefined,
      aggregateRating: card.ratingAvg != null
        ? { '@type': 'AggregateRating', ratingValue: card.ratingAvg, reviewCount: card.ratingCount || 0 }
        : undefined,
    };
    return (
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    );
  }
  return null;
}
