const siteUrl = "https://www.shamslawchamber.com";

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

const routeImages = {
  "": [
    `${siteUrl}/images/team/shamsuddin-rajper.jpg`,
    `${siteUrl}/images/nccia-investigation.jpg`,
  ],
  "/lawyers": [
    `${siteUrl}/images/team/shamsuddin-rajper.jpg`,
    `${siteUrl}/images/team/fayazuddin-rajper.jpg`,
    `${siteUrl}/images/team/jahangir-shams.jpg`,
    `${siteUrl}/images/team/abdul-salam-sheikh.jpg`,
  ],
  "/services/cyber-crime": [`${siteUrl}/images/nccia-investigation.jpg`],
  "/blog/received-an-nccia-notice-what-it-means-and-what-to-do-next": [
    `${siteUrl}/images/nccia-investigation.jpg`,
  ],
};

export default function sitemap() {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/services/cyber-crime" ||
            route.startsWith("/blog/received-an-nccia")
          ? 0.9
          : route.startsWith("/services")
            ? 0.8
            : 0.6,
    ...(routeImages[route] ? { images: routeImages[route] } : {}),
  }));
}
