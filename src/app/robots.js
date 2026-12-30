const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "Bytespider",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/private-jets" },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: "/private-jets",
      })),
    ],
    sitemap: "https://shamslawchamber.com/sitemap.xml",
    host: "https://shamslawchamber.com",
  };
}
