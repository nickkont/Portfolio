// Builds everything listing-related from src/listings/data.js:
//   - the cards in index.html (between the <!-- listings:… --> markers)
//   - one page per listing at listings/<slug>/index.html
//   - public/sitemap.xml
// Runs automatically before `npm run dev` and `npm run build`.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { listings } from '../src/listings/data.js';

const SITE = 'https://nickkont.com';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (n) => '$' + n.toLocaleString('en-US');
const abs = (src) => (src.startsWith('http') ? src : SITE + src);
const imgExtra = (src) => (src.startsWith('http') ? ' referrerpolicy="no-referrer"' : '');
const pageUrl = (l) => `/listings/${l.slug}/`;
const isPast = (l) => l.status === 'past';

// ── Cards on the home page
function card(l) {
  const [src, alt] = l.photos[0];
  return `
            <article class="listing${isPast(l) ? ' listing--past' : ''}" data-reveal>
              <a class="listing__media" href="${pageUrl(l)}" tabindex="-1" aria-hidden="true">
                <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"${imgExtra(src)} />
                <span class="listing__tag${isPast(l) ? ' listing__tag--past' : ''}">${esc(l.tag)}</span>
              </a>
              <div class="listing__body">
                <p class="listing__price">${money(l.price)}<span>/${l.period}</span></p>
                <h3 class="listing__title"><a href="${pageUrl(l)}">${esc(l.title)}</a></h3>
                <p class="listing__loc">${esc(l.neighborhood)} · ${esc(l.zip)}</p>
                <ul class="chips listing__chips">
${l.chips.map((c) => `                  <li>${esc(c)}</li>`).join('\n')}
                </ul>
                <p class="listing__desc">${esc(l.summary)}</p>
                <div class="listing__actions">
                  <a class="btn btn--solid btn--sm" href="${pageUrl(l)}">${isPast(l) ? 'See details' : 'View listing'}</a>
                  <a class="link" href="${esc(l.link[1])}" target="_blank" rel="noopener">${esc(l.link[0])}</a>
                </div>
              </div>
            </article>`;
}

let home = readFileSync('index.html', 'utf8');
for (const status of ['current', 'past']) {
  const re = new RegExp(`(<!-- listings:${status} -->)[\\s\\S]*?(\\s*<!-- /listings:${status} -->)`);
  if (!re.test(home)) throw new Error(`index.html is missing the <!-- listings:${status} --> markers`);
  const cards = listings.filter((l) => l.status === status).map(card).join('');
  home = home.replace(re, (_, a, b) => a + cards + b);
}
writeFileSync('index.html', home);

// ── Shared nav and footer, taken from index.html so they never drift apart
const between = (a, b) => home.slice(home.indexOf(a), home.indexOf(b));
const toHome = (html) => html.replace(/href="#/g, 'href="/#');
const navHtml = toHome(between('<a class="skip"', '<main id="main">')).replace('href="/#main"', 'href="#main"');
const footerHtml = toHome(between('<!-- ───────── Footer', '<script type="module"'));

// ── One page per listing
function page(l) {
  const url = SITE + pageUrl(l);
  const name = `${l.title}, ${l.neighborhood}`;
  const desc = `${l.summary} ${isPast(l) ? 'Rented' : money(l.price) + '/' + l.period} · Listed by Nick Kontonicolaou, Modern Spaces.`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name,
    url,
    description: l.summary,
    image: l.photos.map(([s]) => abs(s)),
    offers: {
      '@type': 'Offer',
      price: l.price,
      priceCurrency: 'USD',
      businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
      availability: isPast(l) ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
    },
    about: {
      '@type': 'Accommodation',
      numberOfBedrooms: l.beds,
      ...(l.baths ? { numberOfBathroomsTotal: l.baths } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${l.street} #${l.unit}`,
        addressLocality: 'Astoria',
        addressRegion: 'NY',
        postalCode: l.zip,
        addressCountry: 'US',
      },
    },
    broker: { '@type': 'RealEstateAgent', '@id': SITE + '/#agent', name: 'Nick Kontonicolaou, Modern Spaces', telephone: '+1-718-791-6703' },
  };
  const many = l.photos.length > 1;
  const [src0, alt0] = l.photos[0];
  const subject = encodeURIComponent(`Question about ${l.title}`);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- Generated from src/listings/data.js by scripts/listings.mjs. Edit the data file, not this page. -->
    <title>${esc(l.title)}, ${esc(l.neighborhood)} NY · ${isPast(l) ? 'Rented' : money(l.price) + '/' + l.period} | Nick Kontonicolaou</title>
    <meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#111111" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(name)} · ${isPast(l) ? 'Rented' : money(l.price) + '/' + l.period}" />
    <meta property="og:description" content="${esc(l.summary)}" />
    <meta property="og:image" content="${esc(abs(src0))}" />
    <meta property="og:site_name" content="Nick Kontonicolaou" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/src/home/home.css" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
  </head>

  <body class="page-listing">
    ${navHtml.trim()}
    <main id="main" class="lp wrap">
      <a class="lp__back link" href="/#listings">&larr; All listings</a>

      <div class="lp__gallery" data-gallery>
        <figure class="lp__main">
          <img src="${esc(src0)}" alt="${esc(alt0)}" data-gallery-main${imgExtra(src0)} />
          <span class="listing__tag${isPast(l) ? ' listing__tag--past' : ''}">${esc(l.tag)}</span>${
            many
              ? `
          <button class="lp__arrow lp__arrow--prev" type="button" aria-label="Previous photo" data-gallery-prev>&lsaquo;</button>
          <button class="lp__arrow lp__arrow--next" type="button" aria-label="Next photo" data-gallery-next>&rsaquo;</button>
          <span class="lp__count" data-gallery-count>1 / ${l.photos.length}</span>`
              : ''
          }
        </figure>${
          many
            ? `
        <div class="lp__thumbs">
${l.photos
  .map(
    ([s, a], i) =>
      `          <button type="button" data-gallery-thumb="${i}" data-src="${esc(s)}" data-alt="${esc(a)}"${i === 0 ? ' aria-current="true"' : ''}><img src="${esc(s)}" alt="" loading="lazy"${imgExtra(s)} /><span class="sr">Show photo ${i + 1}: ${esc(a)}</span></button>`,
  )
  .join('\n')}
        </div>`
            : ''
        }
      </div>

      <div class="lp__grid">
        <div class="lp__info">
          <p class="listing__price">${money(l.price)}<span>/${l.period}</span></p>
          <h1 class="lp__title">${esc(l.title)}</h1>
          <p class="listing__loc">${esc(l.neighborhood)}, Queens, NY ${esc(l.zip)}</p>
          <ul class="chips listing__chips">
${l.chips.map((c) => `            <li>${esc(c)}</li>`).join('\n')}
          </ul>
          <div class="lp__desc">
${l.description.map((p) => `            <p>${esc(p)}</p>`).join('\n')}
          </div>
          <h2 class="lp__h">Details</h2>
          <dl class="lp__facts">
${l.facts.map(([k, v]) => `            <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
          </dl>
        </div>

        <aside class="lp__card">
          <p class="lp__card-k">${isPast(l) ? 'This one\u2019s rented' : 'Interested?'}</p>
          <p class="lp__card-t">${isPast(l) ? 'I can find you one like it.' : 'Ask me about it or set up a showing.'}</p>
          <div class="lp__agent">
            <img src="/img/nick-headshot.jpg" alt="" width="56" height="56" />
            <div><strong>Nick Kontonicolaou</strong><span>Modern Spaces</span></div>
          </div>
          <a class="btn btn--solid btn--block" href="tel:+17187916703">Call or text (718) 791-6703</a>
          <a class="btn btn--ghost btn--block" href="mailto:nick@modernspaces.com?subject=${subject}">Email me</a>
          <a class="link lp__ext" href="${esc(l.link[1])}" target="_blank" rel="noopener">${esc(l.link[0])}</a>
        </aside>
      </div>
    </main>

    ${footerHtml.trim()}
    <script type="module" src="/src/home/home.js"></script>
  </body>
</html>
`;
}

if (existsSync('listings')) rmSync('listings', { recursive: true });
for (const l of listings) {
  mkdirSync(`listings/${l.slug}`, { recursive: true });
  writeFileSync(`listings/${l.slug}/index.html`, page(l));
}

// ── Sitemap
const urls = [
  ['/', 'weekly', '1.0'],
  ...listings.map((l) => [pageUrl(l), 'weekly', isPast(l) ? '0.4' : '0.8']),
  ['/landlords/', 'monthly', '0.8'],
  ['/greek/', 'monthly', '0.7'],
  ['/ukrainian/', 'monthly', '0.7'],
  ['/russian/', 'monthly', '0.7'],
  ['/software/', 'monthly', '0.4'],
];
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, f, p]) => `  <url><loc>${SITE}${u}</loc><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n')}
</urlset>
`,
);

console.log(`listings: ${listings.length} pages + cards + sitemap`);
