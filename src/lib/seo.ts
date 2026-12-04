import { useEffect } from "react";

export const SITE_URL = "https://www.likerssoftwaresolutions.com";

type SeoOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
};

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);

  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }

  el.setAttribute("content", content);
}

/**
 * Per-page metadata. Keeps the document head in sync on client-side
 * navigation without pulling in a router-specific SEO library.
 */
export function useSeo({
  title,
  description,
  path = "/",
  image = "/og-image.png",
  type = "website",
}: SeoOptions) {
  useEffect(() => {
    document.title = title;

    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", type);
    setMeta("property", "og:url", `${SITE_URL}${path}`);
    setMeta("property", "og:image", `${SITE_URL}${image}`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", `${SITE_URL}${image}`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = `${SITE_URL}${path}`;
  }, [title, description, path, image, type]);
}
