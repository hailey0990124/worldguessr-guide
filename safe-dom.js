"use strict";

// Dynamic text is appended as a text node. Callers supply fixed element and attribute names.
function makeElement(tag, attributes, ...children) {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes ?? {})) {
    if (value != null) element.setAttribute(name, String(value));
  }
  element.append(...children.filter(child => child != null));
  return element;
}

// Public agencies and intergovernmental organizations used by the guides.
const guideSourceHosts = new Set([
  "faq.japan-travel.jnto.go.jp", "gov.gs", "omik.osce.org", "pe.usps.com",
  "science.nasa.gov", "taaf.fr", "timor-leste.gov.tl", "unstats.un.org",
  "www.antarctica.gov.au", "www.census.gov", "www.e-stat.go.jp",
  "www.fhwa.dot.gov", "www.fws.gov", "www.gov.kz", "www.gov.uk",
  "www.information.gov.bn", "www.moi.gov.tw", "www.myanmarmissionnewyork.org",
  "www.npolar.no", "www.thb.gov.tw",
]);

function guideSourceUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password && !url.port && guideSourceHosts.has(url.hostname)) {
      return url.href;
    }
  } catch {
    // Omit malformed source links.
  }
  return null;
}

function sourceAnchor(value, label, attributes) {
  const href = guideSourceUrl(value);
  if (!href) return null;
  return makeElement("a", {...attributes, href, rel: "noopener noreferrer"}, label);
}
