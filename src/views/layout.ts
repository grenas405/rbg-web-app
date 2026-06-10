/**
 * layout.ts — one job: wrap page content in the HTML document shell.
 */

import { business } from "../data/business.ts";

export interface Page {
  readonly title: string;
  readonly description: string;
  readonly body: string;
}

export function layout(page: Page): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${page.title}</title>
  <meta name="description" content="${page.description}" />
  <meta property="og:title" content="${page.title}" />
  <meta property="og:description" content="${page.description}" />
  <meta property="og:type" content="business.business" />
  <link rel="icon" href="/static/img/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/static/styles/main.css" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "name": "${business.name}",
    "alternateName": "${business.nickname}",
    "telephone": "${business.phone}",
    "email": "${business.email}",
    "sameAs": ["${business.facebookUrl}", "${business.instagramUrl}"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "${business.address.street}",
      "addressLocality": "${business.address.city}",
      "addressRegion": "${business.address.state}",
      "postalCode": "${business.address.zip}"
    }
  }
  </script>
</head>
<body>
${page.body}
<script src="/static/scripts/app.js" defer></script>
</body>
</html>`;
}
