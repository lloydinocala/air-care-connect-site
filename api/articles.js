// /articles (English) and /aire-azul/articulos (Spanish) on air-careconnect.com, plus /articles-sitemap.xml.
// Articles are written and approved in Journey (Website Articles). Publishing there makes them live here at
// once: this function reads only PUBLISHED articles through the public site_public_articles function.
// Pages are plain server-made HTML (so Google and AI assistants can read them) with Article, FAQ and
// breadcrumb structured data, plus the business's details. Cached at the edge for 5 minutes.

const SB = 'https://gatndtsmjrxdgxquvydw.supabase.co';
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdhdG5kdHNtanJ4ZGd4cXV2eWR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMzMDgzMjMsImV4cCI6MjA5ODg4NDMyM30._JpUIXueoySXdlk_6pNQ_hXzoDlsqsUriNShn5HGVmo';
const SITE = 'air-careconnect.com';
const ORIGIN = 'https://www.air-careconnect.com';

const L = {
  en: {
    base: '/articles', home: '/', brand: 'Air-Care Connect', phone: '(352) 484-6341', tel: 'tel:+13524846341',
    nav: [['/', 'Home'], ['/services', 'Services'], ['/club', 'Air-Care Club'], ['/articles', 'Articles'], ['/contact', 'Contact']],
    book: ['/contact', 'Book service'], listTitle: 'HVAC answers for Central Florida homeowners',
    listSub: 'Plain, honest answers about your AC and heating: what to check yourself, what it means, and when to call.',
    short: 'Short answer', faq: 'Questions people also ask', more: 'More answers', updated: 'Updated', home2: 'Home', arts: 'Articles',
    ctaH: 'Need a hand with your system?', ctaP: 'Air-Care Connect serves Marion, Lake, Sumter, Levy, Citrus and Alachua Counties and The Villages. We try to keep your equipment running before we ever talk about replacing it.',
    ctaBtns: [['/contact', 'Book service'], ['tel:+13524846341', 'Call (352) 484-6341'], ['/club', 'See the Air-Care Club']],
    none: 'New answers are on the way. In the meantime, call us at (352) 484-6341.', notFound: "That article isn't here", notFoundP: 'It may have moved.', all: 'See all articles',
    locale: 'en-US',
  },
  es: {
    base: '/aire-azul/articulos', home: '/aire-azul', brand: 'Aire Azul', phone: '(407) 963-8544', tel: 'tel:+14079638544',
    nav: [['/aire-azul', 'Inicio'], ['/aire-azul/services', 'Servicios'], ['/aire-azul/club', 'Club Aire Azul'], ['/aire-azul/articulos', 'Artículos'], ['/aire-azul/contact', 'Contacto']],
    book: ['/aire-azul/contact', 'Pedir servicio'], listTitle: 'Respuestas sobre aire acondicionado para su hogar en Florida',
    listSub: 'Respuestas claras y honestas sobre su aire acondicionado y calefacción: qué revisar usted mismo, qué significa y cuándo llamar.',
    short: 'Respuesta corta', faq: 'Otras preguntas frecuentes', more: 'Más respuestas', updated: 'Actualizado', home2: 'Inicio', arts: 'Artículos',
    ctaH: '¿Necesita ayuda con su equipo?', ctaP: 'Aire Azul atiende los condados de Marion, Lake, Sumter, Levy, Citrus y Alachua y The Villages. Primero intentamos que su equipo siga funcionando, antes de hablar de reemplazarlo.',
    ctaBtns: [['/aire-azul/contact', 'Pedir servicio'], ['tel:+14079638544', 'Llamar al (407) 963-8544'], ['/aire-azul/club', 'Ver el Club Aire Azul']],
    none: 'Pronto habrá nuevas respuestas. Mientras tanto, llámenos al (407) 963-8544.', notFound: 'Ese artículo no está aquí', notFoundP: 'Es posible que se haya movido.', all: 'Ver todos los artículos',
    locale: 'es-US',
  },
};

async function rpc(lang, args) {
  const r = await fetch(SB + '/rest/v1/rpc/site_public_articles', {
    method: 'POST', headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.assign({ p_site: SITE, p_lang: lang }, args)),
  });
  if (!r.ok) throw new Error('articles ' + r.status);
  return r.json();
}

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2">$1</a>');
}
// Same rules as Journey's preview: ## / ### headings, paragraphs, - bullets, 1. numbered lists, **bold**, *italic*, links.
function md(text) {
  const lines = String(text || '').replace(/\r/g, '').split('\n');
  const out = []; let para = [], list = null;
  const fp = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
  const fl = () => { if (list) { out.push('<' + list.tag + '>' + list.items.map((i) => '<li>' + inline(i) + '</li>').join('') + '</' + list.tag + '>'); list = null; } };
  for (const raw of lines) {
    const line = raw.trim(); let m;
    if (!line) { fp(); fl(); continue; }
    if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { fp(); fl(); const n = Math.min(m[1].length, 3); out.push('<h' + n + '>' + inline(m[2]) + '</h' + n + '>'); continue; }
    if ((m = line.match(/^#\s+(.*)$/))) { fp(); fl(); out.push('<h2>' + inline(m[1]) + '</h2>'); continue; }
    if ((m = line.match(/^[-*•]\s+(.*)$/))) { fp(); if (!list || list.tag !== 'ul') { fl(); list = { tag: 'ul', items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^\d+[.)]\s+(.*)$/))) { fp(); if (!list || list.tag !== 'ol') { fl(); list = { tag: 'ol', items: [] }; } list.items.push(m[1]); continue; }
    fl(); para.push(line);
  }
  fp(); fl();
  return out.join('\n');
}
const ld = (o) => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const BUSINESS = {
  '@type': 'HVACBusiness', name: 'Air-Care Connect', alternateName: 'Aire Azul', url: ORIGIN, telephone: '+1-352-484-6341',
  areaServed: ['Marion County, FL', 'Lake County, FL', 'Sumter County, FL', 'Levy County, FL', 'Citrus County, FL', 'Alachua County, FL', 'The Villages, FL'],
  address: { '@type': 'PostalAddress', addressLocality: 'Ocala', addressRegion: 'FL', addressCountry: 'US' },
};

function page(t, lang, { title, description, canonical, body, jsonld = [], noindex = false }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0B1D3A">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="${esc(t.brand)}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>❄️</text></svg>">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#1A1A2E;background:#F7FBFD;line-height:1.5;-webkit-font-smoothing:antialiased}
  a{color:#2A5298}
  .top{background:#fff;border-bottom:1px solid #E2EAF0;position:sticky;top:0;z-index:20}
  .top .in{max-width:1180px;margin:0 auto;padding:0 20px;height:66px;display:flex;align-items:center;gap:20px}
  .brand{font-family:Poppins,sans-serif;font-weight:800;font-size:21px;color:#1B3A6B;text-decoration:none;white-space:nowrap}
  .brand span{color:#4DB8E8}
  .nav{margin-left:auto;display:flex;gap:18px;align-items:center;font-weight:600;font-size:14.5px}
  .nav a{text-decoration:none;color:#4A5568;white-space:nowrap}.nav a:hover,.nav a.on{color:#1B3A6B}
  .nav .tel{color:#1B3A6B;font-weight:700}
  .nav .cta{background:#1B3A6B;color:#fff;padding:9px 15px;border-radius:999px}
  @media (max-width:820px){.nav a.opt{display:none}.nav{gap:12px}.nav .cta{padding:8px 12px;font-size:13.5px}}
  .art{max-width:780px;margin:0 auto;padding:32px 20px 20px}
  .crumbs{font-size:13.5px;color:#4A5568;margin-bottom:14px}.crumbs a{text-decoration:none}
  .art h1{font-family:Poppins,sans-serif;font-weight:800;font-size:clamp(27px,4.2vw,40px);line-height:1.15;color:#1B3A6B}
  .meta{font-size:13.5px;color:#4A5568;margin:10px 0 20px}
  .answer{background:#E8F6FC;border-left:5px solid #4DB8E8;border-radius:12px;padding:16px 20px;font-size:18px;line-height:1.6}
  .answer b{display:block;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase;color:#2A5298;margin-bottom:4px}
  .body{font-size:17.5px;line-height:1.7;margin-top:8px}
  .body h2{font-family:Poppins,sans-serif;font-size:24px;line-height:1.25;color:#1B3A6B;margin:34px 0 10px}
  .body h3{font-family:Poppins,sans-serif;font-size:19px;color:#2A5298;margin:24px 0 8px}
  .body p{margin:0 0 14px}.body ul,.body ol{margin:0 0 16px 24px}.body li{margin:6px 0}
  .faq{margin-top:36px}.faq h2{font-family:Poppins,sans-serif;font-size:24px;color:#1B3A6B;margin-bottom:12px}
  .faq details{background:#fff;border:1px solid #DCE7EF;border-radius:12px;padding:14px 18px;margin-bottom:10px}
  .faq summary{font-weight:700;cursor:pointer;font-size:17px}.faq details p{margin-top:8px;line-height:1.6}
  .cta{margin:36px 0 10px;background:#1B3A6B;color:#fff;border-radius:20px;padding:26px 24px}
  .cta h2{font-family:Poppins,sans-serif;font-size:23px}
  .cta p{color:#DCEBF7;margin:8px 0 16px;line-height:1.55}
  .cta .row{display:flex;gap:10px;flex-wrap:wrap}
  .btn{display:inline-block;text-decoration:none;font-weight:700;font-size:15px;padding:11px 18px;border-radius:999px;background:#fff;color:#1B3A6B}
  .btn.go{background:#4DB8E8;color:#0B1D3A}
  .more{margin-top:30px}.more h2{font-family:Poppins,sans-serif;font-size:20px;color:#1B3A6B;margin-bottom:10px}
  .list a.item{display:block;background:#fff;border:1px solid #DCE7EF;border-radius:14px;padding:16px 18px;margin-bottom:12px;text-decoration:none;color:#1A1A2E}
  .list a.item:hover{border-color:#4DB8E8}
  .list .t{font-family:Poppins,sans-serif;font-weight:700;font-size:18px;color:#1B3A6B}.list .s{color:#4A5568;margin-top:4px;line-height:1.5}
  .ft{background:#0B1D3A;color:#cbd5e1;font-size:13px;line-height:1.6;text-align:center;padding:22px 20px;margin-top:30px}.ft a{color:#93c5fd}
</style>
${jsonld.map(ld).join('\n')}
<script src="/t.js" defer></script>
</head>
<body>
<header class="top"><div class="in">
  <a class="brand" href="${t.home}">${lang === 'es' ? 'Aire <span>Azul</span>' : 'Air-Care <span>Connect</span>'}</a>
  <nav class="nav">
    ${t.nav.map(([h, l]) => `<a class="opt${h === t.base ? ' on' : ''}" href="${h}">${esc(l)}</a>`).join('')}
    <a class="tel" href="${t.tel}">📞 ${t.phone}</a>
    <a class="cta" href="${t.book[0]}">${esc(t.book[1])}</a>
  </nav>
</div></header>
${body}
<footer class="ft">© ${new Date().getFullYear()} Air-Care Connect · Aire Azul · Ocala, FL · <a href="${t.tel}">${t.phone}</a> · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a></footer>
<script src="https://journey-hvac.app/clara-widget.js" data-org="7194773e-a5fd-4666-bb32-2a70e736e7fb" data-text="+13527235929" data-position="left" data-color="#00A6D6" async></script>
</body>
</html>`;
}

module.exports = async function handler(req, res) {
  const q = req.query || {};
  const lang = q.lang === 'es' ? 'es' : 'en';
  const t = L[lang];
  const day = (ts) => new Date(ts).toLocaleDateString(t.locale, { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
  try {
    if (q.sitemap) {
      const [en, es] = await Promise.all([rpc('en', {}), rpc('es', {})]);
      const urls = [`<url><loc>${ORIGIN}/articles</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`, `<url><loc>${ORIGIN}/aire-azul/articulos</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`]
        .concat(en.map((a) => `<url><loc>${ORIGIN}/articles/${esc(a.slug)}</loc><lastmod>${String(a.updated_at).slice(0, 10)}</lastmod><priority>0.7</priority></url>`))
        .concat(es.map((a) => `<url><loc>${ORIGIN}/aire-azul/articulos/${esc(a.slug)}</loc><lastmod>${String(a.updated_at).slice(0, 10)}</lastmod><priority>0.7</priority></url>`));
      res.setHeader('content-type', 'application/xml; charset=utf-8');
      res.setHeader('cache-control', 'public, s-maxage=300, stale-while-revalidate=3600');
      return res.status(200).send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>');
    }

    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.setHeader('cache-control', 'public, s-maxage=300, stale-while-revalidate=3600');
    const slug = String(q.slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
    const cta = `<div class="cta"><h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p><div class="row">${t.ctaBtns.map(([h, l], i) => `<a class="btn${i === 0 ? ' go' : ''}" href="${h}">${esc(l)}</a>`).join('')}</div></div>`;

    if (!slug) {
      const list = await rpc(lang, {});
      const items = list.length
        ? list.map((a) => `<a class="item" href="${t.base}/${esc(a.slug)}"><div class="t">${esc(a.title)}</div><div class="s">${esc(a.meta_description || a.summary)}</div></a>`).join('')
        : `<p>${esc(t.none)}</p>`;
      return res.status(200).send(page(t, lang, {
        title: `${t.listTitle} · ${t.brand}`, description: t.listSub, canonical: ORIGIN + t.base,
        body: `<main class="art"><div class="crumbs"><a href="${t.home}">${t.home2}</a> › ${t.arts}</div><h1>${esc(t.listTitle)}</h1><p class="meta">${esc(t.listSub)}</p><div class="list">${items}</div>${cta}</main>`,
        jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.listTitle, url: ORIGIN + t.base, inLanguage: lang }],
      }));
    }

    const a = await rpc(lang, { p_slug: slug });
    if (!a) {
      res.setHeader('cache-control', 'public, s-maxage=60');
      return res.status(404).send(page(t, lang, { title: `${t.notFound} · ${t.brand}`, description: t.notFoundP, canonical: ORIGIN + t.base, noindex: true,
        body: `<main class="art"><h1>${esc(t.notFound)}</h1><p class="meta">${esc(t.notFoundP)} <a href="${t.base}">${esc(t.all)}</a>.</p></main>` }));
    }
    const url = ORIGIN + t.base + '/' + a.slug;
    const faq = Array.isArray(a.faq) ? a.faq.filter((x) => x && x.q && x.a) : [];
    const others = (await rpc(lang, {}).catch(() => [])).filter((x) => x.slug !== a.slug).slice(0, 4);
    const updated = a.updated_at && a.published_at && new Date(a.updated_at) - new Date(a.published_at) > 86400000;
    const body = `<main class="art"><article>
<div class="crumbs"><a href="${t.home}">${t.home2}</a> › <a href="${t.base}">${t.arts}</a></div>
<h1>${esc(a.title)}</h1>
<p class="meta">${esc(t.brand)} · ${updated ? t.updated + ' ' + day(a.updated_at) : day(a.published_at)}</p>
<div class="answer"><b>${esc(t.short)}</b>${esc(a.summary)}</div>
<div class="body">${md(a.body_md)}</div>
${faq.length ? `<section class="faq"><h2>${esc(t.faq)}</h2>` + faq.map((x) => '<details><summary>' + esc(x.q) + '</summary><p>' + esc(x.a) + '</p></details>').join('') + '</section>' : ''}
</article>
${cta}
${others.length ? `<section class="more list"><h2>${esc(t.more)}</h2>` + others.map((o) => `<a class="item" href="${t.base}/${esc(o.slug)}"><div class="t">${esc(o.title)}</div></a>`).join('') + '</section>' : ''}
</main>`;
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.meta_description || a.summary, inLanguage: lang, datePublished: a.published_at, dateModified: a.updated_at,
        mainEntityOfPage: url, author: { '@type': 'Organization', name: t.brand, url: ORIGIN }, publisher: Object.assign({ '@context': undefined }, BUSINESS) },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home2, item: ORIGIN + t.home },
        { '@type': 'ListItem', position: 2, name: t.arts, item: ORIGIN + t.base },
        { '@type': 'ListItem', position: 3, name: a.title, item: url }] },
    ];
    if (faq.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
    return res.status(200).send(page(t, lang, { title: `${a.title} · ${t.brand}`, description: a.meta_description || a.summary, canonical: url, body, jsonld }));
  } catch (e) {
    res.setHeader('cache-control', 'no-store');
    return res.status(503).send(page(t, lang, { title: t.brand, description: '', canonical: ORIGIN + t.base, noindex: true,
      body: `<main class="art"><h1>…</h1><p class="meta">${lang === 'es' ? 'Los artículos no están disponibles en este momento. Intente de nuevo en un minuto.' : 'Articles are taking a moment. Please try again in a minute.'}</p></main>` }));
  }
};
