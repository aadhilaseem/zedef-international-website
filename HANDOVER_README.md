# ZedEf International — Website Handover, Scale & SEO Guide

Prepared for **Mr. Rashid Irfani (Tech Lead)**  
Built as an ultra-fast, zero-dependency static site ready to deploy straight onto **`https://zfschools.com/`** and handle massive traffic at edge speed.

---

## Folder Map
```text
website/
├── index.html              # Complete homepage (WebP + Schema + Deferred JS)
├── privacy.html            # Clean Privacy Policy
├── terms.html              # Clean Terms & Conditions
├── 404.html                # Branded 404 error page
├── site-config.js          # ★ SINGLE FILE for all easy edits
├── robots.txt              # Search engine crawl directives
├── sitemap.xml             # XML sitemap for Google Search Console
├── site.webmanifest        # Web app manifest & icons
├── _headers                # Cloudflare Pages / Netlify edge cache headers
├── .htaccess               # Apache / cPanel GZIP + 1-year browser caching
├── assets/
│   ├── brand/              # logo-light/dark (.webp + .png) & favicons
│   ├── css/                # styles.css (readable source) + styles.min.css (prod)
│   ├── js/                 # app.js (readable source) + app.min.js (prod)
│   └── images/             # Lightweight WebP photos (~89% smaller!) + JPG fallbacks
└── HANDOVER_README.md      # This guide
```

---

## Easy 10-Second Edits (`site-config.js`)
Open **`site-config.js`** — no HTML edits needed for routine changes:
1. **Add UAE WhatsApp Number:** Fill `contact.uaePhoneDisplay` and `contact.uaeWhatsAppNumber` (digits only). Both desks appear automatically in the WhatsApp selector.
2. **Add Official Email ID:** Fill `contact.email`. Appears automatically in Contact and `privacy.html`.
3. **Publish Approved Fee Amounts:** Fill `fees.rows`, set `fees.currency`, and change `fees.showPublishedAmounts` to `true`.
4. **Update Legal Entity Name:** Edit `legal.entityName` once finalised.
5. **Re-minify note:** If you edit `styles.css` or `app.js`, remember to update `styles.min.css` / `app.min.js` (or point `index.html` to the unminified source while developing).

---

## Handling Millions of Visitors (Instant Loading)
- Total homepage media weight is **~280 KB** (down from 2,620 KB — **89.3% reduction**).
- Zero frameworks, zero backend database queries, zero render-blocking scripts (`defer` + non-blocking fonts + `fetchpriority="high"` LCP preload).
- **Recommended Hosting:** Deploy on **Cloudflare Pages** (preferred) or place **`zfschools.com`** behind **Cloudflare CDN** (Free/Pro). Because `_headers` and `.htaccess` set 1-year `immutable` caching on `/assets/*`, millions of concurrent visitors are served straight from global edge POPs in milliseconds with near-zero origin load.

---

## Google #1 Ranking Playbook (Post-Launch Steps)
All on-page & technical SEO is already built in (`@graph` JSON-LD `EducationalOrganization` + `WebSite` + `FAQPage`, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml`, Open Graph, Twitter Card). To push **`ZedEf` / `ZedEf International`** to #1 on Google:
1. **Google Search Console:** Verify `zfschools.com`, submit `https://zfschools.com/sitemap.xml`, and click **Request Indexing** on the homepage.
2. **Google Business Profile:** Create verified profiles for **New Muweilah, Sharjah, UAE** and **Kochi, Kerala, India** linking directly to `https://zfschools.com/`.
3. **Consistent Brand Signals:** Ensure Instagram, Facebook, TikTok, Snapchat, LinkedIn, and YouTube bios all say **`ZedEf International`** and link back to `https://zfschools.com/`.
4. **High-Trust Backlinks:** Influencer campaigns, news articles, and parent directories mentioning **`ZedEf`** / **`ZedEf International`** with links to `https://zfschools.com/` build the authority needed to dominate broad searches over time.
