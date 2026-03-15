// src/components/SEO.jsx
import { useEffect } from "react";

export default function SEO() {
  useEffect(() => {
    const siteUrl = "https://www.data8x.ai";
    const siteTitle = "DATA8X | Trusted Generative AI for Enterprise";
    const siteDescription =
      "DATA8X accelerates data and AI initiatives through Generative AI, data management, data governance, Responsible AI, and AI TRiSM.";

    document.title = siteTitle;

    const upsertMeta = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    const upsertLink = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("link");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    upsertMeta('meta[name="description"]', { name: "description", content: siteDescription });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: siteTitle });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: siteDescription });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: siteUrl });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertLink('link[rel="canonical"]', { rel: "canonical", href: siteUrl });
  }, []);

  return null;
}
