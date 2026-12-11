# Themezyo search operations

## Deployment checks

- Set NEXT_PUBLIC_SITE_URL to the public canonical origin on the production build. Keep staging behind access control or the hosting provider’s preview indexing controls. Robots rules are not an authorization mechanism.
- After release, inspect the home page, a service, a blog post, a template, and the assessment tool on the public domain. Confirm their status, canonical, rendered main content, and response headers. Check /robots.txt and /sitemap.xml before submitting the sitemap.
- In Google Search Console, keep the site's existing verification. Use the optional GOOGLE_SITE_VERIFICATION environment variable only when Google supplies a meta-tag token. Submit /sitemap.xml and use URL Inspection to check representative landing pages.
- In Bing Webmaster Tools, use BING_SITE_VERIFICATION with the value from the msvalidate.01 meta tag, or verify with an approved DNS or existing file method. Submit /sitemap.xml. Verify against production since local builds cannot validate site ownership.
- Verify crawler traffic through vendor-documented IP ranges or DNS and use CDN verified-bot controls where available. Check redirects, CDN bot challenges, logs, and rate limits with the hosting account. Avoid granting a bypass based only on a User-Agent value and keep rate limits on private or write endpoints.
- Search agents and model-training agents are in separate robots groups. Existing training access is preserved. The existing broad default public policy remains in place. Review any change to that policy separately.

## IndexNow after publishing

Run npm run notify:indexnow -- --dry-run /services/nextjs-application-repair /blog/nextjs-blank-screen-checklist to preview the exact URLs. After a successful deployment, run the same command without --dry-run only for the canonical URLs genuinely added, changed, or removed in that release. The existing public key file must be accessible at /indexnow-key.txt. The command deduplicates URLs in each invocation. Deduplicate release jobs by deployment ID and avoid retrying permanent validation errors. HTTP 202 means the submission was received pending key validation. IndexNow serves participating search engines and does not directly submit to AI assistants.

## Analytics verification

- The site adds ai_referral_landing, service_view, contact_click, assessment_completed, and project_enquiry_submitted to the existing GA4 stream. Enquiry conversion fires only after the existing server handler accepts a request. assessment_requested is the assessment enquiry subset.
- Register event-scoped custom dimensions for ai_source, ai_signal, service_slug, and enquiry_type as needed. Mark project_enquiry_submitted as a key event and use a GA4 exploration to compare engaged sessions and enquiries by source. Do not add the assessment subset to overall conversion counts a second time.
- A landing is labelled only when an allowlisted referrer or an explicit recognized utm_source is present. Source persists for this browser tab session. Brave Search referrals identify the search site and do not distinguish its AI answer feature from its normal results. Missing referrers and unrecognized direct traffic remain unattributed.
- New events exclude form fields, search query strings, full referrer URLs, and contact details. Existing GA4 consent, retention, and bot settings remain account responsibilities. In GA4 DebugView, test a tagged visit, a plain direct visit, a service view, an assessment completion, and one authorized staging enquiry using non-production delivery settings.

## References

- [Google Search AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic crawler controls](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- [IndexNow protocol](https://www.indexnow.org/documentation)

## Implementation report

### Newly added routes

- Assessment: /assessment.
- Service details under /services/: lovable-website-repair, bolt-application-repair, replit-application-repair, cursor-ai-code-repair, react-application-repair, nextjs-application-repair, ai-production-readiness, ai-code-quality-review, and website-maintenance.
- Technical articles under /blog/: why-nextjs-login-works-locally-but-fails-in-production and why-app-api-produces-502-or-504-after-deployment. The existing Blog URL also serves as the Knowledge Hub.

### Files by area

- Identity and search: app/layout.js, app/page.js, lib/siteIdentity.js, app/robots.js, app/sitemap.js, app/llms.txt/route.js, and .env.example.
- Services and assessment: app/services/page.js, app/services/[slug]/page.js, app/assessment/page.js, components/WebsiteAssessment.jsx, data/customerProblemServices.js, data/serviceDetails.js, and data/serviceEditorial.js.
- Knowledge Hub and templates: lib/blog.js, data/blogPosts.js, data/technicalKnowledgePosts.js, app/blog/[slug]/page.js, and app/templates/[id]/page.js.
- Analytics: components/SiteAnalytics.jsx, lib/siteAnalytics.js, components/Hero.jsx, and app/contact/page.js. The existing form endpoints and delivery logic were preserved.
- IndexNow and verification: scripts/notify-indexnow.mjs, lib/indexNow.mjs, and scripts/check-search.mjs. The existing public verification key was retained. The duplicate static public/llms.txt was removed so Next.js serves the catalog-backed guide.
- Older template month labels are still visible in the catalog, but the site no longer converts them into invented day-level modification dates. Existing articles with unverified dates remain undated. The two new guides show their actual writing date.

### Local verification and open items

- npm run build passed, including Next.js type checking and the postbuild standalone asset copy. The repository’s npm run lint alias also passed; it runs next build and is not a separate lint tool.
- node scripts/check-search.mjs checked all 128 sitemap pages over HTTP, including status, canonical paths, visible headings, JSON-LD parsing, and indexing headers. The sitemap also parsed as XML. /robots.txt, the generated /llms.txt, the existing IndexNow key, HTTP 404 behavior, and contact validation were checked locally.
- A 390px headless mobile browser check covered the assessment, its contact handoff, a service detail, and a technical article. AI referral, assessment completion, CTA click, and subsequent service view were observed in the local analytics queue with external analytics blocked.
- IndexNow dry-run verified URL deduplication. No IndexNow request, analytics event, or enquiry email was sent to external systems during verification.
- Pending production checks: crawler access through the live CDN and firewall; Search Console and Bing ownership and sitemap status; GA4 DebugView and key-event configuration; staging or production mail delivery with approved test data; any third-party rich result validation. The contact endpoint's acceptance response does not independently confirm email delivery.

## Multilingual discovery

- Each public /discover/{language} URL has localized main content, a self-canonical URL, and reciprocal hreflang links for English, French, German, Arabic, Spanish, Portuguese, Hindi, and Japanese. The English discovery page is x-default. The directory appears in the sitemap and the generated AI guide.
- The English full-text service and article URLs stay canonical. Do not add alternate detail URLs or hreflang for them until the main prose is translated and reviewed. The existing selector can show translated titles and summaries and marks English-only detailed passages.
- Use the same published, crawlable content for visitors and search systems. Google Search and Bing provide the search foundations used by their respective AI experiences. The crawler rules preserve separate controls for providers that distinguish search, user-initiated fetches, and training. Add a crawler-specific directive only after its provider documents the token. No discovery configuration guarantees citation or indexing.


## Discovery files

- Keep /sitemap.xml as the full canonical page inventory. The English Knowledge Hub publishes /rss.xml and /feed.json from the same article data. /llms.txt links to the optional /llms-full.txt document.
- Put the exact provider-issued Google HTML or Bing XML verification file in public/ only when file verification is selected. The existing verification meta-tag options remain supported.
- The IndexNow integration explicitly declares /indexnow-key.txt as keyLocation. Keep the existing file and notifier consistent.
- Review the support mailbox listed in public/.well-known/security.txt and renew its Expires date before 2027-11-01. Verify HTTPS access on the public domain after release.
