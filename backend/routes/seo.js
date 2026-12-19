const express = require('express');
const fs = require('fs');
const path = require('path');
const { IMAGE_SELECT, serializeProduct, productPath } = require('../lib/productImages');
const { organization, offerPolicies } = require('../lib/merchantPolicies');
const { renderMetaCatalog } = require('../lib/metaCatalog');
const { productSpecifications, specificationHighlights, productModel, televisionSearchName } = require('../lib/productSpecifications');

const ORIGIN = 'https://essenhome.az';
const ESSEN_CATALOG = '/catalog.html?brand=Essen';
const ESSEN_HEADING = 'Essen məişət texnikası';
const isEssenProduct = item => item.brand?.trim().toLowerCase() === 'essen';
const displayCategoryName = name => name === 'İran sobaları' ? 'Sobalar' : name;
const CATEGORY_SEARCH_TERMS = {
  'Elektromobillər': {
    title: 'Elektromobillər və elektromotolar — uşaq üçün maşınlar | Essen Home',
    description: 'Uşaq üçün elektromobil, elektromoto və akkumulyatorlu maşın modellərini Essen Home-da qiymətləri ilə seçin. Nağd və kreditlə sifariş edin.',
    keywords: 'elektromobil, elektromoto, uşaq üçün maşın, akkumulyatorlu maşın, uşaq elektromobili',
    productContext: 'Uşaqlar üçün elektromobil və elektromoto seçimləri.'
  },
  'Ani çap fotoaparatları': {
    title: 'Ani çap fotoaparatları — Instax və Polaroid qiymətləri | Essen Home',
    description: 'Fujifilm Instax, Polaroid və ani çap fotoaparatlarını Essen Home-da qiymətləri ilə seçin. Nağd və kreditlə sifariş edin.',
    keywords: 'ani çap fotoaparatı, instax, polaroid, instant kamera, fujifilm instax',
    productContext: 'Ani çap fotoaparatı, Instax və Polaroid modelləri.'
  },
  'Fotoaparatlar': {
    title: 'Fotoaparatlar — Canon, Sony və kamera qiymətləri | Essen Home',
    description: 'Canon, Sony və digər fotoaparat modellərini Essen Home-da qiymətləri ilə seçin. Foto və video üçün kameraları nağd və kreditlə sifariş edin.',
    keywords: 'fotoaparat, kamera, canon fotoaparat, sony kamera, rəqəmsal fotoaparat',
    productContext: 'Foto və video üçün rəqəmsal fotoaparat və kamera seçimləri.'
  },
  'Smart eynəklər': {
    title: 'Smart eynəklər — Ray-Ban Meta və ağıllı eynək qiymətləri | Essen Home',
    description: 'Ray-Ban Meta və digər smart eynəkləri Essen Home-da qiymətləri ilə seçin. Ağıllı eynəkləri nağd və kreditlə sifariş edin.',
    keywords: 'smart eynək, ağıllı eynək, ray-ban meta, meta glasses, kamera eynəyi',
    productContext: 'Ağıllı eynək və smart eynək modelləri.'
  },
  'Çıraqlar': {
    title: 'Çıraqlar və işıqlandırma — qiymətlər | Essen Home',
    description: 'Ev üçün çıraq və işıqlandırma modellərini Essen Home-da qiymətləri ilə seçin. Rahat və müasir işıqlandırma həllərini sifariş edin.',
    keywords: 'çıraq, işıqlandırma, ev üçün çıraq, lampa, dekorativ işıqlandırma',
    productContext: 'Ev üçün çıraq və müasir işıqlandırma seçimləri.'
  },
  'Saxlama qabları': {
    title: 'Saxlama qabları — qida saxlama qabı qiymətləri | Essen Home',
    description: 'Mətbəx üçün saxlama qabları, qapaqlı qida qabları və plastik konteynerləri Essen Home-da qiymətləri ilə seçin. Nağd və kreditlə sifariş edin.',
    keywords: 'saxlama qabları, qida saxlama qabı, qapaqlı qablar, plastik konteyner, mətbəx saxlama qabı',
    productContext: 'Mətbəx üçün qapaqlı qida saxlama qabları və plastik konteyner seçimləri.'
  },
  'Epilyatorlar': {
    title: 'Epilyatorlar — epilyator qiymətləri | Essen Home',
    description: 'Bədən və üz üçün epilyator modellərini Essen Home-da qiymətləri ilə seçin. Nağd və kreditlə sifariş edin.',
    keywords: 'epilyator, epilyator qiyməti, qadın epilyatoru, bədən üçün epilyator, üz üçün epilyator',
    productContext: 'Bədən və üz üçün epilyator modelləri.'
  },
  'Fotoepilyatorlar': {
    title: 'Fotoepilyatorlar — IPL və lazer epilyator qiymətləri | Essen Home',
    description: 'IPL və fotoepilyator modellərini Essen Home-da qiymətləri ilə seçin. Ev üçün lazer epilyatorları nağd və kreditlə sifariş edin.',
    keywords: 'fotoepilyator, lazer epilyator, IPL epilyator, ev üçün lazer epilyator, fotoepilyator qiyməti',
    productContext: 'IPL və fotoepilyator modelləri, evdə istifadə üçün epilyasiya cihazları.'
  }
};
const PAGE_SIZE = 45000;
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const productUrl = item => ORIGIN + productPath(item);
const xml = (root, body) => `<?xml version="1.0" encoding="UTF-8"?><${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</${root}>`;
const isSamsungTelevision = item => item.subcategory === 'Televizorlar' && /^samsung$/i.test(item.brand?.trim() || '');
const isHonor600Pro = item => /honor\s*600\s*pro/i.test(item.name || '');

// Build search terms from the actual product record rather than maintaining a
// manually curated keyword list. This keeps new products discoverable as soon
// as they are published, while preserving category-specific wording.
function productSearchTerms(item, specs) {
  const terms = [item.name, item.brand, item.category, item.subcategory];
  // Product-specific details make every new record more descriptive without
  // requiring a separate manual SEO edit in the admin panel.
  terms.push(...specs.slice(0, 6).map(([name, value]) => `${name} ${value}`));
  const categoryTerms = CATEGORY_SEARCH_TERMS[item.subcategory]?.keywords;
  if (categoryTerms) terms.push(...categoryTerms.split(','));
  if (isSamsungTelevision(item)) {
    terms.push('Samsung televizor', 'Samsung TV', 'Samsung Smart TV');
    const screen = specs.find(([name]) => /ekranın diaqonalı|ekran ölçüsü/i.test(name))?.[1];
    const resolution = specs.find(([name]) => /ekran icazəsi|görüntü imkanı/i.test(name))?.[1];
    if (screen) terms.push(`${screen} Samsung televizor`);
    if (/4k|uhd/i.test(resolution || '')) terms.push('Samsung 4K televizor', 'Samsung 4K Smart TV');
  }
  if (isHonor600Pro(item)) {
    terms.push('Honor 600 Pro', 'Honor 600 Pro 12/256 GB', 'Honor 600 Pro Golden White', 'Honor telefon', 'Honor smartfon');
  }
  return [...new Set(terms
    .map(value => String(value || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim())
    .filter(value => value.length > 1 && value.length <= 120)
  )].join(', ');
}

function productSearchHeading(item, specs) {
  const { headline, summary } = specificationHighlights(specs, item.subcategory);
  const model = productModel(item, specs);
  const tvName = televisionSearchName(item, specs);
  const savedTitle = item.seoTitle?.trim();
  const genericTitle = savedTitle?.startsWith(item.name) && (
    /^\s*(?:-\s*\d+(?:[.,]\d+)?\s*(?:AZN|₼)?\s*)?\|\s*Essen Home$/i.test(savedTitle.slice(item.name.length)) ||
    /^\s*—\s*qiyməti və kreditlə satış\s*\|\s*Essen Home$/i.test(savedTitle.slice(item.name.length))
  );
  const customTitle = genericTitle ? '' : savedTitle;
  const compact = value => value.toLocaleLowerCase('az').replace(/\s+/g, '');
  const words = value => value.toLocaleLowerCase('az').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const brand = item.brand?.trim();
  let displayName = item.name;
  if (brand && !` ${words(displayName)} `.includes(` ${words(brand)} `)) displayName = `${brand} ${displayName}`;
  if (item.subcategory === 'Smartfonlar' && !/smartfon/i.test(displayName)) displayName = `Smartfon ${displayName}`;
  if (model && !compact(displayName).includes(compact(model))) displayName += ` ${model}`;
  if (tvName) displayName = customTitle ? item.name : tvName;
  else if (headline && !compact(displayName).includes(compact(headline))) displayName += ` — ${headline}`;
  return { displayName, customTitle, headline, summary, model };
}

function renderProduct(template, product) {
  const item = serializeProduct(product);
  const url = productUrl(item);
  const specs = productSpecifications(item.specs);
  const { displayName, customTitle, headline, summary, model } = productSearchHeading(item, specs);
  const series = specs.find(([name, value]) => /^seriya(sı)?$/i.test(name) && value.length <= 60 && !/^(var|yox|xeyr|bəli)$/i.test(value))?.[1];
  // Keep automatically generated titles purchase-intent focused. Product names and
  // model numbers stay intact, while "qiyməti" matches the way shoppers search.
  const title = customTitle || (headline || displayName !== item.name ? `${displayName} — qiyməti | Essen Home` : item.seoTitle?.trim() || `${item.name} — qiyməti və kreditlə satış | Essen Home`);
  const categoryContext = CATEGORY_SEARCH_TERMS[item.subcategory]?.productContext || '';
  const samsungTvContext = isSamsungTelevision(item) ? 'Samsung televizor və Smart TV seçimləri.' : '';
  const honorContext = isHonor600Pro(item) ? 'Honor 600 Pro 12/256 GB Golden White smartfon modeli.' : '';
  const genericCategoryContext = item.subcategory ? `${displayCategoryName(item.subcategory)} kateqoriyasında məhsul seçimi.` : '';
  const defaultDescription = `${item.name} — Essen Home. Qiymət: ${item.price} AZN. ${item.description || categoryContext || samsungTvContext || honorContext || genericCategoryContext || 'Məhsulun xüsusiyyətləri və mövcudluğu.'}`.replace(/\s+/g, ' ').trim();
  const searchName = series && item.name.toLocaleLowerCase('az').includes(series.toLocaleLowerCase('az')) ? series : displayName;
  const specificationDescription = `${searchName}. ${summary.join(', ')}${samsungTvContext ? `. ${samsungTvContext}` : ''}${honorContext ? `. ${honorContext}` : ''}${!samsungTvContext && !honorContext && genericCategoryContext ? `. ${genericCategoryContext}` : ''}. Qiyməti: ${item.price} ₼. Essen Home-da nağd və kreditlə sifariş edin.`;
  const savedDescription = item.seoDescription?.trim();
  const generatedDescription = savedDescription && (
    savedDescription === `${item.name} — nağd və kreditlə əldə edin` ||
    (savedDescription.startsWith(`${item.name} — `) &&
      savedDescription.includes('Qiymət:') &&
      savedDescription.endsWith('Essen Home-dan nağd və kreditlə sifariş edin.'))
  );
  const customDescription = summary.length && generatedDescription ? '' : savedDescription;
  const description = customDescription || (summary.length ? specificationDescription : defaultDescription);
  const metaDescription = customDescription || (description.length <= 170 ? description : description.slice(0, 170).replace(/\s+\S*$/, '') + '…');
  let image;
  try {
    const parsed = new URL(item.image, ORIGIN);
    if (item.image && ['http:', 'https:'].includes(parsed.protocol)) image = parsed.href;
  } catch (_) { /* A product without a valid image is still indexable. */ }
  const keywords = productSearchTerms(item, specs);
  const data = {
    '@context': 'https://schema.org', '@type': 'Product', name: item.name,
    description: item.description || description, sku: String(item.id), url,
    ...(item.category || item.subcategory ? { category: [item.category, item.subcategory].filter(Boolean).join(' > ') } : {}),
    ...(keywords ? { keywords } : {}),
    ...(model ? { model: String(model) } : {}),
    ...(image ? { image: [image] } : {}),
    ...(item.brand ? { brand: { '@type': 'Brand', name: item.brand } } : {}),
    ...(specs.length ? { additionalProperty: specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })) } : {}),
    offers: { '@type': 'Offer', url, priceCurrency: 'AZN', price: item.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: `https://schema.org/${Number(item.stock) > 0 ? 'InStock' : 'OutOfStock'}`,
      seller: organization(), ...offerPolicies(item.price) }
  };
  const crumbs = [{ name: 'Ana səhifə', item: ORIGIN + '/' }];
  const params = new URLSearchParams();
  if (item.category) {
    params.set('category', item.category);
    crumbs.push({ name: item.category, item: ORIGIN + '/catalog.html?' + params.toString() });
  }
  if (item.subcategory && item.subcategory !== item.category) {
    params.set('subcategory', item.subcategory);
    crumbs.push({ name: displayCategoryName(item.subcategory), item: ORIGIN + '/catalog.html?' + params.toString() });
  }
  crumbs.push({ name: item.name, item: url });
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })) };
  const breadcrumbHtml = crumbs.map((crumb, i) => i === crumbs.length - 1 ? '<span aria-current="page">' + escape(crumb.name) + '</span>' : '<a href="' + escape(crumb.item) + '">' + escape(crumb.name) + '</a>').join('<span aria-hidden="true">›</span>');
  const highlights = [
    ...(series ? [`Seriya: ${series}`] : []),
    ...(model ? [`Model kodu: ${model}`] : []),
    ...summary.slice(0, 5)
  ];
  const highlightsHtml = highlights.length
    ? '<aside id="productHighlights" class="card spec-card" aria-labelledby="productHighlightsTitle"><h2 id="productHighlightsTitle">Əsas xüsusiyyətlər</h2><ul>' +
      highlights.map(value => '<li>' + escape(value) + '</li>').join('') + '</ul></aside>'
    : '';
  const metadata = `<meta name="description" content="${escape(metaDescription)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="product-id" content="${item.id}">
<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(metaDescription)}">
${image ? `<meta name="twitter:image" content="${escape(image)}">` : ''}
<link rel="canonical" href="${escape(url)}">
<meta property="og:type" content="product"><meta property="og:site_name" content="Essen Home">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(metaDescription)}">
<meta property="og:url" content="${escape(url)}">${image ? `<meta property="og:image" content="${escape(image)}">` : ''}
<script type="application/ld+json">${JSON.stringify([data, breadcrumb]).replace(/</g, '\\u003c')}</script>`;
  const content = `<article class="card" style="padding:24px"><h1>${escape(item.name)}</h1>
${image ? `<img src="${escape(image)}" alt="${escape(item.name)}" style="max-width:100%;max-height:320px;object-fit:contain">` : ''}
<p>${escape(item.price)} AZN</p><p>${Number(item.stock) > 0 ? 'Stokda var' : 'Stokda yoxdur'}</p>
${item.brand ? `<p>Brend: ${escape(item.brand)}</p>` : ''}
${specs.length ? '<h2>Xüsusiyyətlər</h2><dl>' + specs.map(([name, value]) => `<dt>${escape(name)}</dt><dd>${escape(value)}</dd>`).join('\n') + '</dl>' : ''}
${item.description ? `<h2>Əlavə qeydlər</h2><p style="white-space:pre-line">${escape(item.description)}</p>` : ''}
<a href="/catalog.html">Digər məhsullar</a></article>`;
  return template.replace('<head>', '<head><base href="/">').replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<nav[^>]*id="crumbs"[^>]*>)[\s\S]*?<\/nav>/, () => '<nav class="crumbs" id="crumbs" aria-label="Səhifə yolu">' + breadcrumbHtml + '</nav>')
    .replace('</head>', () => `${metadata}</head>`)
    .replace(/(<section id="view">)[\s\S]*?(<\/section>)/, () => `<section id="view">${content}${highlightsHtml}</section>`);
}

function createSeoRouter(prisma) {
  const router = express.Router();
  router.get('/api/delivery-options', (_req, res) => res.set('Cache-Control', 'no-store').json({
    minDate: require('../../frontend/order-policy').earliestDate(), serverNow: new Date().toISOString()
  }));
  router.get('/delivery-returns.html', (_req, res) => {
    const policyTemplate = fs.readFileSync(path.join(__dirname, '../../frontend/delivery-returns.html'), 'utf8');
    const schema = JSON.stringify({ '@context': 'https://schema.org', ...organization() }).replace(/</g, '\\u003c');
    res.type('html').send(policyTemplate.replace('</head>', `<script type="application/ld+json">${schema}</script></head>`));
  });
  const readProductTemplate = () => fs.readFileSync(path.join(__dirname, '../../frontend/product.html'), 'utf8');
  async function catalogProducts(homepageOnly = false) {
    const [products, sections] = await Promise.all([
      prisma.product.findMany({ include: { placements: true, images: { select: IMAGE_SELECT, orderBy: [{ position: 'asc' }, { id: 'asc' }] } }, orderBy: [{ sortPosition: 'asc' }, { id: 'asc' }] }),
      prisma.homeSection.findMany({ where: { active: true }, include: { products: { select: { productId: true } } } })
    ]);
    const featured = new Set(sections.flatMap(section => section.products.map(link => link.productId)));
    if (homepageOnly) return products.filter(item => featured.has(item.id));
    return products.filter(item => featured.has(item.id) || ![item.subcategory, ...(item.placements || []).map(place => place.subcategory)].some(value => /smartfon|notbuk|noutbuk/i.test(value || '')));
  }
  const belongsTo = (item, category, subcategory) => [{ category: item.category, subcategory: item.subcategory }, ...(item.placements || [])].some(place => (!category || place.category === category) && (!subcategory || place.subcategory === subcategory));
  const unavailable = res => res.status(503).set('Retry-After', '60').type('text').send('Müvəqqəti xəta. Bir az sonra yenidən yoxlayın.');
  router.get('/meta-catalog.xml', async (_req, res) => {
    try {
      res.set('Cache-Control', 'no-store').type('application/xml').send(renderMetaCatalog(await catalogProducts(true)));
    } catch (error) { console.error('Meta catalog failed:', error.message); unavailable(res); }
  });
  router.get('/catalog.html', async (req, res) => {
    try {
    // The timed catalogue gets its products only from its own membership API.
    // Do not inject the general catalogue's server-rendered cards here.
    if (req.query.timed === '1') {
      const template=fs.readFileSync(path.join(__dirname, '../../frontend/catalog.html'), 'utf8');
      return res.set('Cache-Control','no-store').type('html').send(template.replace(/<title>[\s\S]*?<\/title>/, '<title>Qırmızı Cümə — Essen Home</title>').replace('</head>', '<meta name="robots" content="noindex,follow"><link rel="canonical" href="https://essenhome.az/catalog.html?timed=1"></head>'));
    }
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const subcategory = typeof req.query.subcategory === 'string' ? req.query.subcategory.trim() : '';
    const essenCatalog = !category && !subcategory && req.query.brand === 'Essen';
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (subcategory) params.set('subcategory', subcategory);
    const url = ORIGIN + (essenCatalog ? ESSEN_CATALOG : '/catalog.html' + (params.size ? '?' + params.toString() : ''));
    const label = essenCatalog ? ESSEN_HEADING : displayCategoryName(subcategory || category) || 'Məişət texnikası və elektronika';
    const taxonomy = CATEGORY_SEARCH_TERMS[subcategory || category];
    const title = taxonomy?.title || `${essenCatalog ? label : displayCategoryName(subcategory || category) || 'Məhsul kataloqu'} — qiymətlər və kreditlə satış | Essen Home`;
    const description = taxonomy?.description || (essenCatalog
      ? 'Essen brendinin məişət texnikası modellərinə, qiymətlərinə və xüsusiyyətlərinə baxın. Essen Home mağazası Xırdalanda yerləşir.'
      : `${label}: modelləri, qiymətləri və xüsusiyyətləri müqayisə edin. Essen Home-da nağd və kreditlə əldə edin.`);
    const items = (await catalogProducts()).filter(item => essenCatalog ? isEssenProduct(item) : belongsTo(item, category, subcategory)).map(serializeProduct);
    const allowed = ['category', 'subcategory', 'gclid', 'fbclid'];
    if (essenCatalog) allowed.push('brand');
    const filtered = Object.keys(req.query).some(key => !allowed.includes(key) && !key.startsWith('utm_'));
    const tags = `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="${filtered || !items.length ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<link rel="canonical" href="${escape(url)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Essen Home">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${escape(url)}"><meta property="og:image" content="${ORIGIN}/img/logo.png">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${ORIGIN}/img/logo.png">`;
    const links = items.map(item =>
      `<article class="bg-white rounded-xl shadow-sm border border-gray-200 p-4"><a href="${escape(productUrl(item))}">${item.image ? `<img src="${escape(new URL(item.image, ORIGIN).href)}" alt="${escape(item.name)}" loading="lazy" width="240" height="240" style="max-width:100%;height:180px;object-fit:contain">` : ''}<h2>${escape(item.name)}</h2></a><p>${escape(item.price)} ₼</p></article>`
    ).join('');
    const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: label, url, description, ...(taxonomy ? { keywords: taxonomy.keywords } : {}), mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((item,index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: productUrl(item) })) } };
    let html = fs.readFileSync(path.join(__dirname, '../../frontend/catalog.html'), 'utf8').replace(/<title>[\s\S]*?<\/title>/, () => tags);
    html = html.replace(/(<h1[^>]*id="catalogTitle"[^>]*>)[\s\S]*?<\/h1>/, (_,open) => open + escape(essenCatalog ? label : displayCategoryName(subcategory || category) || 'Bütün məhsullar') + `</h1>${taxonomy ? `<p id="catalogSeoIntro">${escape(description)}</p>` : ''}`);
    html = html.replace(/(<div id="productGrid" class=")hidden ([^"]*">)[\s\S]*?<\/div>/, (_,open,rest) => open + rest + links + '</div>');
    html = html.replace('</head>', () => '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script></head>');
    res.set('Cache-Control', 'no-store').type('html').send(html);
    } catch (error) { console.error('Catalog SEO failed:', error.message); unavailable(res); }
  });
  // Keep ChatGPT Search explicitly crawlable. OAI-SearchBot is independent from
  // model-training crawlers, so this does not require granting any extra training use.
  router.get('/robots.txt', (_req, res) => res.type('text').send(`User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`));
  router.get('/sitemap.xml', async (_req, res) => {
    try {
      const count = await prisma.product.count();
      const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
      const entries = Array.from({ length: pages }, (_, i) => `<sitemap><loc>${ORIGIN}/sitemap-products-${i + 1}.xml</loc></sitemap>`).join('');
      res.type('application/xml').send(xml('sitemapindex', `<sitemap><loc>${ORIGIN}/sitemap-pages.xml</loc></sitemap><sitemap><loc>${ORIGIN}/sitemap-vacancies.xml</loc></sitemap>${entries}`));
    } catch (error) { console.error('Sitemap failed:', error.message); unavailable(res); }
  });
  router.get('/sitemap-pages.xml', async (_req, res) => {
    try {
      const urls = new Set(['/', '/catalog.html', '/delivery-returns.html', '/haqqimizda.html', '/korporativ-satislar.html', '/topdan-satislar.html', '/vakansiyalar.html', '/ai-shopping-guide.html']);
      for (const item of await catalogProducts()) {
        if (isEssenProduct(item)) urls.add(ESSEN_CATALOG);
        for (const place of [{ category: item.category, subcategory: item.subcategory }, ...(item.placements || [])]) {
          if (!place.category) continue;
          const params = new URLSearchParams({ category: place.category });
          urls.add('/catalog.html?' + params.toString());
          if (place.subcategory) { params.set('subcategory', place.subcategory); urls.add('/catalog.html?' + params.toString()); }
        }
      }
      res.set('Cache-Control', 'no-store').type('application/xml').send(xml('urlset', [...urls].map(page => `<url><loc>${escape(ORIGIN + page)}</loc></url>`).join('')));
    } catch (error) { console.error('Category sitemap failed:', error.message); unavailable(res); }
  });
  router.get(/^\/sitemap-products-([1-9]\d*)\.xml$/, async (req, res) => {
    try {
      const page = Number(req.params[0]);
      const count = await prisma.product.count();
      if (!Number.isSafeInteger(page) || page > Math.max(1, Math.ceil(count / PAGE_SIZE))) return res.sendStatus(404);
      const products = await prisma.product.findMany({ select: { id: true, name: true, category: true, subcategory: true, updatedAt: true }, orderBy: { id: 'asc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE });
      res.type('application/xml').send(xml('urlset', products.map(item => `<url><loc>${escape(productUrl(item))}</loc><lastmod>${new Date(item.updatedAt).toISOString()}</lastmod></url>`).join('')));
    } catch (error) { console.error('Product sitemap failed:', error.message); unavailable(res); }
  });
  const productPage = async (req, res) => {
    const value = req.path === '/product.html' ? req.query.id : req.params[0];
    const id = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : 0;
    if (!Number.isSafeInteger(id) || id <= 0 || id > 2147483647) return res.status(404).set('X-Robots-Tag', 'noindex').type('html').send('Məhsul tapılmadı. <a href="/catalog.html">Kataloqa qayıt</a>');
    try {
      const item = await prisma.product.findUnique({ where: { id }, include: { images: { select: IMAGE_SELECT, orderBy: [{ position: 'asc' }, { id: 'asc' }] } } });
      if (!item) return res.status(404).set('X-Robots-Tag', 'noindex').type('html').send('Məhsul tapılmadı. <a href="/catalog.html">Kataloqa qayıt</a>');
      const canonicalPath = productPath(item);
      if (req.path !== canonicalPath) {
        const query = new URLSearchParams(req.originalUrl.split('?')[1] || '');
        query.delete('id');
        return res.redirect(301, canonicalPath + (query.size ? '?' + query.toString() : ''));
      }
      res.set('Cache-Control', 'no-store').type('html').send(renderProduct(readProductTemplate(), item));
    } catch (error) { console.error('Product page failed:', error.message); unavailable(res); }
  };
  router.get('/product.html', productPage);
  router.get(/^\/[a-z0-9-]+\/[a-z0-9-]+-([1-9]\d*)\/?$/, productPage);
  router.use((req, res, next) => {
    if (/^\/(cart|orders|profile|favourites|compare|admin|login|register)(\.html|\/|$)/i.test(req.path)) res.set('X-Robots-Tag', 'noindex, follow');
    next();
  });
  return router;
}

module.exports = { createSeoRouter, renderProduct };


