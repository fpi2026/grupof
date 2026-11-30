import type { APIRoute } from "astro";
import { withBase } from "../lib/site";

/** Built from `site` and `base` in astro.config.mjs, so it follows your domain. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase("/sitemap-index.xml"), site).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
