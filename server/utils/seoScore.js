/**
 * SEO Score engine - RankMath/Yoast style
 * Returns score 0-100 and factor breakdown
 */
export function calculateSeoScore(entityType, entity, seoMeta) {
  const factors = [];
  const warnings = [];
  let score = 0;
  const maxPoints = 100;

  const focusKeyword = seoMeta?.focusKeyword || "";
  const metaTitle = seoMeta?.metaTitle || entity?.title || entity?.name || "";
  const metaDesc = seoMeta?.metaDescription || entity?.description || entity?.summary || "";
  const content = entity?.description || entity?.content || entity?.summary || "";
  const slug = entity?.slug || "";
  const wordCount = content ? content.split(/\s+/).length : 0;

  // Focus keyword in title (15 pts)
  if (focusKeyword && metaTitle.toLowerCase().includes(focusKeyword.toLowerCase())) {
    score += 15;
    factors.push({ name: "Keyword in title", pass: true, points: 15 });
  } else if (focusKeyword) {
    factors.push({ name: "Keyword in title", pass: false, points: 0 });
    warnings.push("Focus keyword not in meta title");
  } else {
    factors.push({ name: "Keyword in title", pass: false, points: 0 });
    warnings.push("No focus keyword set");
  }

  // Focus keyword in meta description (15 pts)
  if (focusKeyword && metaDesc.toLowerCase().includes(focusKeyword.toLowerCase())) {
    score += 15;
    factors.push({ name: "Keyword in meta description", pass: true, points: 15 });
  } else if (focusKeyword) {
    factors.push({ name: "Keyword in meta description", pass: false, points: 0 });
    warnings.push("Focus keyword not in meta description");
  } else {
    factors.push({ name: "Keyword in meta description", pass: false, points: 0 });
  }

  // Focus keyword in slug (10 pts)
  if (focusKeyword && slug.toLowerCase().includes(focusKeyword.toLowerCase().replace(/\s+/g, "-"))) {
    score += 10;
    factors.push({ name: "Keyword in slug", pass: true, points: 10 });
  } else if (focusKeyword) {
    factors.push({ name: "Keyword in slug", pass: false, points: 0 });
    warnings.push("Focus keyword not in slug");
  } else {
    factors.push({ name: "Keyword in slug", pass: false, points: 0 });
  }

  // Meta title length (10 pts) - 50-60 chars ideal
  const titleLen = metaTitle.length;
  if (titleLen >= 50 && titleLen <= 60) {
    score += 10;
    factors.push({ name: "Title length (50-60 chars)", pass: true, points: 10 });
  } else if (titleLen > 0) {
    const pts = titleLen >= 30 && titleLen <= 70 ? 5 : 0;
    score += pts;
    factors.push({ name: "Title length (50-60 chars)", pass: pts > 0, points: pts });
    if (titleLen < 30) warnings.push("Meta title too short");
    if (titleLen > 70) warnings.push("Meta title too long");
  } else {
    factors.push({ name: "Title length", pass: false, points: 0 });
    warnings.push("Missing meta title");
  }

  // Meta description length (10 pts) - 150-160 chars ideal
  const descLen = metaDesc.length;
  if (descLen >= 150 && descLen <= 160) {
    score += 10;
    factors.push({ name: "Meta description (150-160 chars)", pass: true, points: 10 });
  } else if (descLen > 0) {
    const pts = descLen >= 120 && descLen <= 170 ? 5 : 0;
    score += pts;
    factors.push({ name: "Meta description length", pass: pts > 0, points: pts });
    if (descLen < 120) warnings.push("Meta description too short");
    if (descLen > 170) warnings.push("Meta description too long");
  } else {
    factors.push({ name: "Meta description", pass: false, points: 0 });
    warnings.push("Missing meta description");
  }

  // Content length (blogs: 1500+ words) (15 pts)
  const minWords = entityType === "post" || entityType === "news" ? 1500 : 300;
  if (wordCount >= minWords) {
    score += 15;
    factors.push({ name: `Content length (min ${minWords} words)`, pass: true, points: 15 });
  } else if (wordCount > 0) {
    const pts = wordCount >= minWords * 0.5 ? 5 : 0;
    score += pts;
    factors.push({ name: `Content length (${wordCount} words)`, pass: pts > 0, points: pts });
    if (wordCount < minWords) warnings.push(`Content too short (${wordCount} words, min ${minWords})`);
  } else {
    factors.push({ name: "Content length", pass: false, points: 0 });
  }

  // Keyword density 1-2% (10 pts)
  if (focusKeyword && content) {
    const kwLower = focusKeyword.toLowerCase();
    const contentLower = content.toLowerCase();
    const matches = contentLower.split(kwLower).length - 1;
    const density = (matches / wordCount) * 100;
    if (density >= 1 && density <= 2) {
      score += 10;
      factors.push({ name: "Keyword density (1-2%)", pass: true, points: 10, value: `${density.toFixed(2)}%` });
    } else if (density > 0) {
      const pts = density >= 0.5 && density <= 3 ? 5 : 0;
      score += pts;
      factors.push({ name: "Keyword density", pass: pts > 0, points: pts, value: `${density.toFixed(2)}%` });
      if (density < 0.5) warnings.push("Keyword density too low");
      if (density > 3) warnings.push("Keyword density too high (keyword stuffing)");
    } else {
      factors.push({ name: "Keyword density", pass: false, points: 0 });
      warnings.push("Focus keyword not found in content");
    }
  } else {
    factors.push({ name: "Keyword density", pass: false, points: 0 });
  }

  // Internal links (5 pts) - simplified: check for links in content
  const hasInternalLinks = content && /<a\s+href=["']\/(?!\/)/.test(content) || content?.includes('href="/');
  if (hasInternalLinks) {
    score += 5;
    factors.push({ name: "Internal links", pass: true, points: 5 });
  } else {
    factors.push({ name: "Internal links", pass: false, points: 0 });
  }

  // Image alt (5 pts) - simplified: entity has image
  const hasImage = !!(entity?.image);
  if (hasImage) {
    score += 5;
    factors.push({ name: "Image present", pass: true, points: 5 });
  } else {
    factors.push({ name: "Image present", pass: false, points: 0 });
  }

  // H1 present (5 pts) - entity has title
  const hasH1 = !!(entity?.title || entity?.name);
  if (hasH1) {
    score += 5;
    factors.push({ name: "H1/Title present", pass: true, points: 5 });
  } else {
    factors.push({ name: "H1/Title present", pass: false, points: 0 });
    warnings.push("Missing H1/title");
  }

  return {
    score: Math.min(100, Math.round(score)),
    factors,
    warnings,
  };
}
