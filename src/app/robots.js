export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private-jets",
    },
    sitemap: "https://shamslawchamber.com/sitemap.xml",
  };
}
