const fs = require('fs');
const path = require('path');
const glob = require('glob');

const SITE_URL = 'https://www.acehost.ca';
const OUTPUT_PATH = path.join(process.cwd(), 'public', 'sitemap.xml');
const PAGES_DIR = path.join(process.cwd(), 'src', 'pages');
const LISTINGS_INDEX = path.join(process.cwd(), 'src', 'data', 'listings', 'index.ts');
const POST_DIR = path.join(process.cwd(), 'src', 'pages', 'post');
const BLOG_ARTICLES = path.join(process.cwd(), 'src', 'utils', 'blogArticles.ts');

const EXCLUDED_PATHS = [
  '_app.tsx',
  '_document.tsx',
  'api',
  '404.tsx',
  '500.tsx',
  '_error.tsx',
];

const EXCLUDED_ROUTES = new Set([
  '/upload',
  '/llms.txt',
  '/services',
  '/services/drywall',
  '/services/flooring',
  '/services/kitchen-bath',
  '/services/mold',
  '/services/structural-drying',
  '/about',
  '/blog',
  '/post/whistlers-winter-outlook-2024-from-el-nino-challenges-to-la-nina-promises',
  '/listings/hygge-chalet',
]);

function getListingSlugs() {
  const content = fs.readFileSync(LISTINGS_INDEX, 'utf8');
  const match = content.match(/export const listingSlugs = \[([\s\S]*?)\] as const/);
  if (!match) return [];
  return match[1]
    .split('\n')
    .map((line) => line.trim().replace(/["',]/g, ''))
    .filter(Boolean);
}

/**
 * Real publish/update dates from blogArticles.ts. File times can't be used:
 * every file gets the build date on Vercel, so all pages looked changed daily.
 */
function getArticleDates() {
  const dates = new Map();
  const content = fs.readFileSync(BLOG_ARTICLES, 'utf8');
  for (const block of content.split(/\n  \{\n/).slice(1)) {
    const link = block.match(/link:\s*"([^"]+)"/)?.[1];
    const date =
      block.match(/modifiedAt:\s*"(\d{4}-\d{2}-\d{2})/)?.[1] ??
      block.match(/publishedAt:\s*"(\d{4}-\d{2}-\d{2})/)?.[1];
    if (link && date) dates.set(link, date);
  }
  return dates;
}

function getBlogPostRoutes() {
  if (!fs.existsSync(POST_DIR)) return [];

  return fs
    .readdirSync(POST_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) =>
      fs.existsSync(path.join(POST_DIR, entry.name, 'index.tsx'))
    )
    .map((entry) => ({ route: `/post/${entry.name}` }))
    .filter(({ route }) => !EXCLUDED_ROUTES.has(route));
}

function getAllPages() {
  const files = glob.sync('**/*.{tsx,jsx,ts,js}', { cwd: PAGES_DIR });

  return files
    .filter((file) => !EXCLUDED_PATHS.some((excluded) => file.startsWith(excluded)))
    .filter((file) => !file.includes('['))
    .map((file) => {
      const url = file
        .replace(/\.(tsx|jsx|ts|js)$/, '')
        .replace(/\/index$/, '');

      return { route: url === 'index' ? '/' : `/${url}` };
    })
    .filter(({ route }) => !EXCLUDED_ROUTES.has(route))
    .filter(({ route }) => !route.includes('.backup'));
}

function getListingRoutes() {
  return getListingSlugs()
    .map((slug) => `/listings/${slug}`)
    .filter((route) => !EXCLUDED_ROUTES.has(route))
    .map((route) => ({ route }));
}

function dedupePages(pages) {
  const seen = new Map();
  for (const page of pages) {
    if (!seen.has(page.route)) {
      seen.set(page.route, page);
    }
  }
  return Array.from(seen.values());
}

function generateUrlEntry(route, lastmod) {
  const url = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  const { priority, changefreq } = getRoutePriority(route);

  return `  <url>
    <loc>${url}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const CORE_ROUTES = [
  '/',
  '/properties',
  '/list-property',
  '/concierge-service',
  '/our-story',
  '/contact',
  '/blogs',
  '/faq',
];

function getRoutePriority(route) {
  if (route === '/') {
    return { priority: 1.0, changefreq: 'weekly' };
  }
  if (CORE_ROUTES.includes(route)) {
    return { priority: 0.9, changefreq: 'weekly' };
  }
  if (route.startsWith('/listings/')) {
    return { priority: 0.8, changefreq: 'monthly' };
  }
  if (route.startsWith('/post/')) {
    return { priority: 0.7, changefreq: 'weekly' };
  }
  if (route.startsWith('/vancouver-listings/')) {
    return { priority: 0.65, changefreq: 'monthly' };
  }
  if (route.startsWith('/worldwide-listings/')) {
    return { priority: 0.6, changefreq: 'monthly' };
  }
  return { priority: 0.7, changefreq: 'weekly' };
}

function routeRank(route) {
  const coreIndex = CORE_ROUTES.indexOf(route);
  if (coreIndex !== -1) return coreIndex;
  if (route.startsWith('/listings/')) return 100;
  if (route.startsWith('/post/')) return 200;
  if (route.startsWith('/vancouver-listings/')) return 300;
  if (route.startsWith('/worldwide-listings/')) return 400;
  return 250;
}

function generateSitemap() {
  const pages = dedupePages([
    ...getAllPages(),
    ...getListingRoutes(),
    ...getBlogPostRoutes(),
  ]).sort(
    (a, b) => routeRank(a.route) - routeRank(b.route) || a.route.localeCompare(b.route)
  );

  const articleDates = getArticleDates();
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => generateUrlEntry(page.route, articleDates.get(page.route))).join('\n')}
</urlset>`;

  fs.writeFileSync(OUTPUT_PATH, sitemap);
  console.log(`Sitemap generated at ${OUTPUT_PATH} (${pages.length} URLs)`);
}

generateSitemap();
