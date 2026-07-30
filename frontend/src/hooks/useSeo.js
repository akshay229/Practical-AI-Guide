import { useEffect } from "react";

// Lightweight SEO hook — updates <title>, <meta name="description">,
// canonical link, Open Graph, Twitter Card, and optional JSON-LD.
// All tags added by this hook are tagged with data-seo-managed="1"
// so they can be cleanly refreshed on the next render / route change.

const SEO_ATTR = "data-seo-managed";

function upsertMeta({ name, property, content }) {
  if (!content) return;
  const selector = name
    ? `meta[name="${name}"]`
    : `meta[property="${property}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    if (name) el.setAttribute("name", name);
    if (property) el.setAttribute("property", property);
    el.setAttribute(SEO_ATTR, "1");
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink({ rel, href }) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute(SEO_ATTR, "1");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function clearJsonLd() {
  document.head
    .querySelectorAll(`script[type="application/ld+json"][${SEO_ATTR}="1"]`)
    .forEach((el) => el.remove());
}

function injectJsonLd(schemas) {
  if (!schemas || schemas.length === 0) return;
  for (const schema of schemas) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute(SEO_ATTR, "1");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function useSeo({
  title,
  description,
  canonical,
  ogImage,
  ogType = "website",
  twitterCard = "summary_large_image",
  jsonLd,
  siteName = "Practical AI Guide",
} = {}) {
  useEffect(() => {
    if (title) document.title = title;

    if (description) upsertMeta({ name: "description", content: description });

    if (canonical) upsertLink({ rel: "canonical", href: canonical });

    // Open Graph
    upsertMeta({ property: "og:site_name", content: siteName });
    if (title) upsertMeta({ property: "og:title", content: title });
    if (description)
      upsertMeta({ property: "og:description", content: description });
    if (canonical) upsertMeta({ property: "og:url", content: canonical });
    upsertMeta({ property: "og:type", content: ogType });
    if (ogImage) upsertMeta({ property: "og:image", content: ogImage });

    // Twitter Card
    upsertMeta({ name: "twitter:card", content: twitterCard });
    if (title) upsertMeta({ name: "twitter:title", content: title });
    if (description)
      upsertMeta({ name: "twitter:description", content: description });
    if (ogImage) upsertMeta({ name: "twitter:image", content: ogImage });

    // JSON-LD structured data
    clearJsonLd();
    injectJsonLd(jsonLd);

    return () => {
      // On unmount, clear JSON-LD only. Meta tags will be overwritten by
      // the next page's useSeo call — this avoids a flash of "no metadata".
      clearJsonLd();
    };
  }, [
    title,
    description,
    canonical,
    ogImage,
    ogType,
    twitterCard,
    siteName,
    JSON.stringify(jsonLd || null),
  ]);
}
