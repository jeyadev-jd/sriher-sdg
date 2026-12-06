export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { BASE } from "@/lib/seo";

/** Search engines and AI assistants are welcome: the content is public reporting. */
export default function robots(): MetadataRoute.Robots {
  const ai = [
    "Googlebot", "Googlebot-Image", "Google-Extended", "GoogleOther", "Bingbot", "DuckDuckBot", "DuckAssistBot", "YandexBot", "Baiduspider", "Applebot",
    "anthropic-ai", "cohere-ai", "MistralAI-User", "YouBot", "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot", "Amazonbot", "Diffbot", "LinkedInBot", "Twitterbot", "Timpibot", "Kangaroo Bot", "PetalBot",
    "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "Bingbot"];
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...ai.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
