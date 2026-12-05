const siteUrl = "https://shamslawchamber.com";

const routes = [
  "",
  "/about",
  "/lawyers",
  "/practice-areas",
  "/services",
  "/services/criminal-law",
  "/services/family-law",
  "/services/corporate-law",
  "/services/property-law",
  "/services/civil-litigation",
  "/services/constitutional-law",
  "/services/cyber-crime",
  "/services/banking-finance",
  "/blog",
  "/blog/received-an-nccia-notice-what-it-means-and-what-to-do-next",
  "/faq",
  "/success-stories",
  "/book-consultation",
  "/contact",
  "/disclaimer",
  "/privacy-policy",
  "/terms-conditions",
];

export default function sitemap() {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.6,
  }));
}
