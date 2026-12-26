import { articleTypeLabels } from "@/data/articles";
import { articlePath, getArticles, getMoviesForArticle, getSeriesForArticle } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function GET() {
  const items = getArticles().slice(0, 40).map((article) => {
    const leadVisual = getMoviesForArticle(article)[0] ?? getSeriesForArticle(article)[0];
    const image = article.image ?? leadVisual?.image;
    const enclosure = image ? `\n      <enclosure url="${escapeXml(absoluteUrl(image))}" type="image/jpeg"/>` : "";
    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${absoluteUrl(articlePath(article))}</link>
      <guid isPermaLink="true">${absoluteUrl(articlePath(article))}</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(articleTypeLabels[article.type])}</category>${enclosure}
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MoviesMarvel</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-us</language>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
