# Bátai László | Portfolio

A bilingual, static portfolio and CV site for Bátai László. It presents four existing projects, education, work experience, skills, and contact details in English and Hungarian.

## Run locally

The site has no package installation step. Start a local static server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html`, `style.css`, `script.js`: responsive portfolio and CV.
- `privacy.html`, `privacy.js`: bilingual privacy and legal information.
- `robots.txt`, `sitemap.xml`, `sitemaps.xml`: crawler rules, the URL sitemap, and a sitemap index.
- `vercel.json`: browser security response headers for Vercel.
- `assets/`, `én.jpg`, and `Bátai László CV.pdf`: existing project previews, portrait, and CV.

The main page keeps project descriptions in semantic HTML, so the portfolio content remains readable without JavaScript. JavaScript handles language switching, the mobile menu, reveal effects, and footer links. It does not write cookies or browser storage, call analytics, or load third-party scripts or fonts.

The privacy page reflects that setup: no contact form, tracking cookies, analytics, or ad pixels. Email links open the visitor's email application. Vercel may process technical request and security data as described in its privacy notice.

The SEO setup uses a descriptive title and summary, canonical URL, Open Graph metadata, `Person` structured data, and an absolute-URL sitemap. A `meta keywords` tag is omitted because Google Search does not use it for ranking. The project copy supplies relevant phrases in context.

The current canonical domain is `https://batailaszlocv-umber.vercel.app/`. If the deployed domain changes, update the canonical and social metadata in `index.html`, the canonical URL in `privacy.html`, and the URLs in `robots.txt`, `sitemap.xml`, and `sitemaps.xml`.

The footer links to the Instagram, LinkedIn, and Facebook profiles supplied for this rebuild. Dribbble and Behance links are not included because no profile URLs were supplied.

The response headers restrict scripts, styles, images, connections, framing, and browser features to what this static site needs. If a form or external service is added later, review the content security policy and privacy notice before enabling it.

