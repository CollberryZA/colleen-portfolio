import { readFileSync } from "node:fs";
const approvedHeader=readFileSync(new URL("./approved-header.html",import.meta.url),"utf8");
const approvedFooter=readFileSync(new URL("./approved-footer.html",import.meta.url),"utf8");
const navItems = [
  ["Home", "/", "home"],
  ["About", "/about/", "about"],
  ["Experience", "/experience/", "experience"],
  ["Use Cases & Projects", "/use-cases/", "use-cases"],
  ["Contact", "/contact/", "contact"],
];

export function renderPage({ title, description, path, active, content, pageClass = "" }) {
  const canonical = `https://colleen-thomas.digiberry.io${path}`;
  const nav = navItems.map(([label, href, key]) => {
    const current = active === key ? ' aria-current="page" class="active"' : "";
    return `<a href="${href}"${current}>${label}</a>`;
  }).join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="theme-color" content="#fffdf9">
  <title>Colleen Thomas | Portfolio</title>
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/svg+xml" href="/assets/ct-favicon-uat.svg">
  <link rel="apple-touch-icon" href="/assets/ct-badge.jpg">
  <meta property="og:type" content="profile">
  <meta property="og:site_name" content="Colleen Thomas Professional Portfolio">
  <meta property="og:locale" content="en_ZA">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${title} | Colleen Thomas">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://colleen-thomas.digiberry.io/assets/og-share-card.jpg">
  <meta property="og:image:secure_url" content="https://colleen-thomas.digiberry.io/assets/og-share-card.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1264">
  <meta property="og:image:height" content="848">
  <meta property="og:image:alt" content="Colleen Thomas — Senior Scrum Master and Technical Project Manager">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title} | Colleen Thomas">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://colleen-thomas.digiberry.io/assets/og-share-card.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ${path === "/contact/" ? '<link rel="stylesheet" href="/contact-prototype.css">' : '<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/prototype.css"><link rel="stylesheet" href="/refinements.css"><link rel="stylesheet" href="/approved-shell.css">'}
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>:focus-visible{outline:3px solid #CB3576;outline-offset:4px}.skip-link{position:absolute;left:-9999px}.skip-link:focus{left:16px;top:16px;z-index:100}.channel-row{flex-wrap:wrap}.channel-value{overflow-wrap:anywhere}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}</style>
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Colleen Thomas","jobTitle":["Scrum Master","Agile Delivery Lead","Technical Project Manager"],"url":"https://colleen-thomas.digiberry.io/","email":"mailto:colleen@digiberry.io","telephone":"+27839296777","address":{"@type":"PostalAddress","addressLocality":"Cape Town","addressCountry":"ZA"}}</script>
</head>
<body class="${pageClass}">
  <a class="skip-link" href="#main">Skip To Content</a>
${approvedHeader.replace(/class="cp-nav-item(?: active)?"/g, 'class="cp-nav-item"').replace(`href="${path}" class="cp-nav-item"`, `href="${path}" class="cp-nav-item active" aria-current="page"`)}
  <main id="main">${content}</main>
${approvedFooter}
  <button class="back-to-top" type="button" aria-label="Back To Top">↑ <span>Back To Top</span></button>
  <dialog class="image-dialog" id="image-dialog" aria-labelledby="certificate-dialog-title"><button class="dialog-close" type="button" aria-label="Close Certificate">×</button><img alt="Selected certificate preview"><p id="certificate-dialog-title"></p></dialog>
  <script src="/site.js"></script>
</body>
</html>`;
}


