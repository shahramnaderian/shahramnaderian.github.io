# SEO audit and implementation notes

Audit date: 2026-12-21
Repository: https://github.com/shahramnaderian/shahramnaderian.github.io
Production URL: https://shahramnaderian.github.io/

## Scope and evidence

This is a static HTML site. The repository currently contains a personal homepage and the standalone `mohandes-yar/` electrical-calculation tool. The audit inspected the default-branch source, `robots.txt`, `sitemap.xml`, and the two public URLs.

Important deployment discrepancy: the live homepage fetched during this audit returned the title "شهرام | وب‌سایت شخصی" and a description/content set that do not match the current `main/index.html` source (whose title identifies Shahram Naderian and whose description mentions engineering, programming and AI). Confirm the GitHub Pages publishing source/branch and deployment status. Do not assume repository edits are live until the deployed HTML matches the branch.

## Changes committed

- Homepage: refined the Persian meta description and expanded the Person structured-data `knowsAbout` topics. Existing canonical, robots, Open Graph and Twitter metadata were retained.
- `mohandes-yar/index.html`: added a canonical URL, index/follow directives, descriptive Open Graph and Twitter metadata, a more search-intent-aligned title/description, and Schema.org `WebApplication` structured data. The structured data describes the tool without claiming ratings, prices, certifications or unsupported capabilities.
- `mohandes-yar.html`: set its canonical URL to the primary `/mohandes-yar/` route to consolidate the legacy duplicate URL.

## Existing technical signals

- `robots.txt` permits crawling and points to the sitemap.
- `sitemap.xml` already lists the homepage and the canonical `/mohandes-yar/` URL.
- The homepage already had a canonical URL, index/follow robots directive, social metadata and Person JSON-LD.
- The app page is a client-side calculator. Its own warning correctly describes calculations as preliminary and not a substitute for professional electrical design.

## Keyword and content strategy

Use these as topic hypotheses, not as measured search-volume or trend claims. Validate them in Google Search Console and Google Trends before prioritizing:

1. Brand: شهرام نادریان، Shahram Naderian.
2. Main service/topic: طراحی برق ساختمان، محاسبات برق ساختمان.
3. Tool intent: محاسبه آنلاین جریان برق تک‌فاز و سه‌فاز، محاسبه توان، محاسبه افت ولتاژ کابل، برآورد اولیه کابل.
4. Secondary project intent: اوقات شرعی مریوان، اپلیکیشن اوقات شرعی (only if the related project page is live and useful).

Keep the personal homepage focused on the person and portfolio. Give each substantial tool or project its own crawlable page with original instructions, examples, limitations, author/source information and useful internal links. Avoid keyword stuffing, doorway pages, mass-produced trend pages or fabricated expertise.

## Remaining work requiring owner data or platform access

- Verify the GitHub Pages source and successful deployment; compare live title, canonical, metadata and rendered content with the committed source.
- Connect/inspect Google Search Console to review indexing, queries, clicks, impressions, CTR, country/device splits and Core Web Vitals. No Search Console account data was available in this audit.
- Use Google Trends and Search Console query history to identify rising topics; this audit does not claim measured trends or search volumes.
- Run PageSpeed Insights / Lighthouse on mobile and desktop, then prioritize measured Core Web Vitals and accessibility issues.
- In Search Console, inspect the canonical URLs and submit the sitemap if it is not already submitted. Request indexing for important updated URLs after deployment.
- Publish genuinely useful Persian articles based on real experience: worked examples for voltage drop, single-/three-phase current calculations, cable-selection factors and electrical safety limitations. Have qualified professionals review safety-critical engineering content.
- Build relevant, earned links through project documentation, professional profiles and communities. Do not buy bulk links or use automated link schemes.

## Measurement

Track a baseline and review monthly: indexed canonical pages, non-brand impressions/clicks, query positions, organic CTR, conversions/contact clicks, mobile performance and referring domains. Ranking position varies by query, location and personalization; no SEO implementation can guarantee first place.
