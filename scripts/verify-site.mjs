import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SHOT_DIR = path.join(ROOT, 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_meta': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
  '.wasm': 'application/wasm',
};

function startStaticServer(port = 4329) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(DIST, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(port, '127.0.0.1', () => resolve({ server, baseUrl: `http://127.0.0.1:${port}` }));
  });
}

function findExecutable() {
  const cacheDir = path.join(process.env.HOME || '', 'Library/Caches/ms-playwright');
  if (fs.existsSync(cacheDir)) {
    const dirs = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-') && !d.includes('headless'));
    for (const d of dirs.sort().reverse()) {
      const candidates = [
        path.join(cacheDir, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
        path.join(cacheDir, d, 'chrome-mac/Chromium.app/Contents/MacOS/Chromium'),
      ];
      for (const c of candidates) {
        if (fs.existsSync(c)) return c;
      }
    }
  }
  return undefined;
}

const ROUTES = [
  { path: '/', slug: 'home' },
  { path: '/our-school/', slug: 'our-school' },
  { path: '/leadership/', slug: 'leadership' },
  { path: '/academics/', slug: 'academics' },
  { path: '/campus/', slug: 'campus' },
  { path: '/admissions/', slug: 'admissions' },
  { path: '/galleries/', slug: 'galleries' },
  { path: '/resources/', slug: 'resources' },
  { path: '/contact/', slug: 'contact' },
  { path: '/search/', slug: 'search' },
];

const VIEWPORTS = [
  { width: 320, height: 640, name: '320' },
  { width: 390, height: 844, name: '390' },
  { width: 768, height: 1024, name: '768' },
  { width: 1024, height: 768, name: '1024' },
  { width: 1440, height: 900, name: '1440' },
  { width: 1920, height: 1080, name: '1920' },
];

const report = {
  timestamp: new Date().toISOString(),
  webgl: {},
  viewports: [],
  pages: [],
  interactions: {},
  downloads: [],
  reducedMotion: {},
  summary: { passed: true, errors: [] },
};

const { server, baseUrl } = await startStaticServer(4329);
const executablePath = findExecutable();
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
  args: [
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--enable-unsafe-swiftshader',
  ],
});

try {
  // 1. Validate Homepage across all 6 viewports + Real WebGL check at 1440px
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.width <= 390 ? 2 : 1,
    });
    const page = await context.newPage();
    const runtimeErrors = [];
    const failedRequests = [];
    page.on('pageerror', (err) => runtimeErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') runtimeErrors.push(msg.text());
    });
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('favicon')) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);

    const metrics = await page.evaluate(() => {
      const hero = document.querySelector('#world-of-mags');
      const canvas = hero?.querySelector('canvas');
      const h1 = document.querySelector('h1');
      const h1Rect = h1 ? h1.getBoundingClientRect() : null;
      const brandRect = document.querySelector('.brand-lockup')?.getBoundingClientRect();
      const actionsRect = document.querySelector('.header-actions')?.getBoundingClientRect();
      const navEl = document.querySelector('.header-nav');
      const navVisible = navEl && getComputedStyle(navEl).display !== 'none';
      const navRect = navVisible ? navEl.getBoundingClientRect() : null;
      const headerOverlap =
        (brandRect && actionsRect && brandRect.right > actionsRect.left - 4) ||
        (brandRect && navRect && brandRect.right > navRect.left - 4) ||
        (navRect && actionsRect && navRect.right > actionsRect.left - 4);
      const scrollWidth = document.documentElement.scrollWidth;
      const innerWidth = window.innerWidth;

      let canvasStats = { present: false, width: 0, height: 0, uniqueSampleColors: 0, hasGoldGlow: false };
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        canvasStats.present = true;
        canvasStats.width = Math.round(rect.width);
        canvasStats.height = Math.round(rect.height);
        try {
          const tmp = document.createElement('canvas');
          tmp.width = 64;
          tmp.height = 64;
          const ctx = tmp.getContext('2d');
          ctx.drawImage(canvas, 0, 0, 64, 64);
          const data = ctx.getImageData(0, 0, 64, 64).data;
          const colors = new Set();
          let goldPixels = 0;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            colors.add(`${r >> 3},${g >> 3},${b >> 3}`);
            if (r > 170 && g > 120 && b < 160) goldPixels++;
          }
          canvasStats.uniqueSampleColors = colors.size;
          canvasStats.hasGoldGlow = goldPixels > 3;
          canvasStats.goldPixels = goldPixels;
        } catch (e) {
          canvasStats.error = String(e);
        }
      }

      return {
        webglReady: hero?.getAttribute('data-webgl-ready') === 'true',
        fallbackVisible: Boolean(document.querySelector('.universe-fallback')),
        overflowX: scrollWidth - innerWidth,
        scrollWidth,
        innerWidth,
        h1Text: h1?.textContent?.trim(),
        h1RightClip: h1Rect ? Math.round(h1Rect.right - innerWidth) : 0,
        headerOverlap: Boolean(headerOverlap),
        canvasStats,
      };
    });

    await page.screenshot({ path: path.join(SHOT_DIR, `home-${vp.name}.png`), fullPage: false });
    if (vp.name === '1440') {
      await page.screenshot({ path: path.join(SHOT_DIR, `home-1440-full.png`), fullPage: true });
      report.webgl = {
        webglReady: metrics.webglReady,
        fallbackVisible: metrics.fallbackVisible,
        canvasStats: metrics.canvasStats,
      };
    }

    const vpResult = {
      viewport: `${vp.width}x${vp.height}`,
      overflowX: metrics.overflowX,
      h1RightClip: metrics.h1RightClip,
      headerOverlap: metrics.headerOverlap,
      webglReady: metrics.webglReady,
      fallbackVisible: metrics.fallbackVisible,
      uniqueColors: metrics.canvasStats.uniqueSampleColors,
      goldPixels: metrics.canvasStats.goldPixels || 0,
      runtimeErrors,
      failedRequests,
    };
    report.viewports.push(vpResult);

    if (metrics.headerOverlap) report.summary.errors.push(`Header element overlap detected at ${vp.name}`);

    if (metrics.overflowX > 1) report.summary.errors.push(`Horizontal overflow at ${vp.name}: ${metrics.overflowX}px`);
    if (!metrics.webglReady || metrics.fallbackVisible) report.summary.errors.push(`WebGL failed or fell back at ${vp.name}`);
    if (metrics.canvasStats.uniqueSampleColors < 10) report.summary.errors.push(`WebGL canvas appears blank/flat at ${vp.name}`);
    if (runtimeErrors.length) report.summary.errors.push(`Runtime errors at ${vp.name}: ${runtimeErrors.join('; ')}`);
    if (failedRequests.length) report.summary.errors.push(`Failed requests at ${vp.name}: ${failedRequests.join('; ')}`);

    await context.close();
  }

  // 2. Interactive Feature Verification (1440px)
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const intErrors = [];
  page.on('pageerror', (e) => intErrors.push(e.message));

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1400);

  // 2a. 3D Destination Switching + Camera Choreography + Discovery Portal
  const destChecks = [];
  for (const destId of ['discover', 'create', 'belong', 'learn']) {
    await page.click(`[data-destination-btn="${destId}"]`);
    await page.waitForTimeout(750);
    const active = await page.getAttribute('#world-of-mags', 'data-active-destination');
    const portalTitle = await page.textContent('.discovery-portal-title');
    destChecks.push({ destId, active, portalTitle: portalTitle?.trim() });
    if (destId === 'create') {
      await page.screenshot({ path: path.join(SHOT_DIR, 'home-1440-dest-create.png') });
    }
  }
  report.interactions.destinations3D = destChecks;

  // 2b. Pointer drag across 3D canvas
  await page.mouse.move(720, 420);
  await page.mouse.down();
  await page.mouse.move(890, 390, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  report.interactions.canvasDragOk = intErrors.length === 0;

  // 2c. Interactive Audience Switcher
  await page.locator('#audience-journeys').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.click('[data-audience-tab="child"]');
  await page.waitForTimeout(350);
  const childHeading = await page.textContent('#audience-journeys h3');
  await page.screenshot({ path: path.join(SHOT_DIR, 'home-1440-audience-explorer.png') });
  report.interactions.audienceSwitch = { switchedToChild: true, heading: childHeading?.trim() };
  if (!childHeading?.includes('Build, click, imagine')) {
    report.summary.errors.push(`Audience switch failed to update heading: got "${childHeading?.trim()}"`);
  }

  // 2d. Full-Screen Contextual Navigation Overlay
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.click('.menu-trigger-btn');
  await page.waitForTimeout(450);
  const overlayVisible = await page.isVisible('#mags-nav-overlay');
  await page.screenshot({ path: path.join(SHOT_DIR, 'nav-overlay-1440.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const overlayClosed = !(await page.isVisible('#mags-nav-overlay'));
  report.interactions.navigationOverlay = { overlayVisible, overlayClosed };

  // 2e. Pagefind Instant Search Modal
  await page.click('button[aria-label="Search Maharaja Agrasen Global School"]');
  await page.waitForTimeout(400);
  await page.fill('.search-input', 'Balvatika');
  await page.waitForTimeout(800);
  const searchCount = await page.locator('.search-result-item').count();
  await page.screenshot({ path: path.join(SHOT_DIR, 'search-modal-1440.png') });
  await page.keyboard.press('Escape');
  report.interactions.pagefindSearch = { query: 'Balvatika', resultCount: searchCount };
  if (searchCount < 1) report.summary.errors.push('Pagefind search returned 0 results for Balvatika');

  // 3. Validate all internal pages + screenshots + broken links + images
  const allHrefs = new Set();
  const allDownloads = new Set();

  for (const r of ROUTES) {
    const pErrors = [];
    const pFails = [];
    const onErr = (e) => pErrors.push(e.message);
    const onRes = (res) => {
      if (res.status() >= 400 && !res.url().includes('favicon')) pFails.push(`${res.status()} ${res.url()}`);
    };
    page.on('pageerror', onErr);
    page.on('response', onRes);

    await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);

    const check = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter((img) => img.complete && img.naturalWidth === 0).map((i) => i.src);
      const links = Array.from(document.querySelectorAll('a[href]')).map((a) => a.getAttribute('href'));
      return {
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim(),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        imageCount: imgs.length,
        brokenImgs,
        links,
      };
    });

    for (const href of check.links) {
      if (!href) continue;
      if (href.startsWith('/downloads/')) allDownloads.add(href);
      else if (href.startsWith('/') && !href.startsWith('//')) allHrefs.add(href.split('#')[0]);
    }

    if (r.slug !== 'home') {
      await page.screenshot({ path: path.join(SHOT_DIR, `page-${r.slug}-1440.png`), fullPage: false });
    }

    // Specific page interaction checks
    if (r.slug === 'admissions') {
      const initialPts = await page.textContent('[data-points-total]');
      await page.click('button:has-text("Sibling currently studying at MAGS")');
      await page.click('button:has-text("Child of MAGS School Staff")');
      await page.waitForTimeout(200);
      const maxPts = await page.textContent('[data-points-total]');
      report.interactions.admissionsCalculator = { initialPts: initialPts?.trim(), maxPts: maxPts?.trim() };
      if (maxPts?.trim() !== '100') {
        report.summary.errors.push(`Admissions point calculator expected 100, got ${maxPts}`);
      }
      await page.screenshot({ path: path.join(SHOT_DIR, 'page-admissions-explorer-1440.png') });
    }

    if (r.slug === 'galleries') {
      await page.click('button:has-text("Cultural")');
      await page.waitForTimeout(250);
      await page.locator('.album-photo-tile').first().click();
      await page.waitForTimeout(350);
      const lbOpen = await page.isVisible('[role="dialog"]');
      await page.screenshot({ path: path.join(SHOT_DIR, 'page-galleries-lightbox-1440.png') });
      await page.keyboard.press('Escape');
      report.interactions.galleryLightbox = { lbOpen };
      if (!lbOpen) report.summary.errors.push('Gallery lightbox did not open');
    }

    page.off('pageerror', onErr);
    page.off('response', onRes);

    report.pages.push({
      route: r.path,
      title: check.title,
      h1: check.h1,
      overflowX: check.overflowX,
      imageCount: check.imageCount,
      brokenImgs: check.brokenImgs,
      runtimeErrors: pErrors,
      failedRequests: pFails,
    });

    if (check.brokenImgs.length) report.summary.errors.push(`Broken images on ${r.path}: ${check.brokenImgs.join(', ')}`);
    if (check.overflowX > 1) report.summary.errors.push(`Overflow on ${r.path}: ${check.overflowX}px`);
    if (pErrors.length) report.summary.errors.push(`Runtime errors on ${r.path}: ${pErrors.join('; ')}`);
    if (pFails.length) report.summary.errors.push(`Failed requests on ${r.path}: ${pFails.join('; ')}`);
  }

  // 4. Verify all internal routes and PDF downloads
  for (const dl of Array.from(allDownloads).sort()) {
    const res = await fetch(`${baseUrl}${dl}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const isPdf = buf.subarray(0, 5).toString('ascii') === '%PDF-';
    report.downloads.push({ file: dl, status: res.status, bytes: buf.length, validPdf: isPdf });
    if (res.status !== 200 || !isPdf) {
      report.summary.errors.push(`Invalid download ${dl}: status=${res.status}, validPdf=${isPdf}`);
    }
  }

  for (const href of Array.from(allHrefs)) {
    const res = await fetch(`${baseUrl}${href}`);
    if (res.status !== 200) {
      report.summary.errors.push(`Broken internal link: ${href} (${res.status})`);
    }
  }

  await ctx.close();

  // 5. Reduced Motion Verification
  const rmCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmCtx.newPage();
  const rmErrors = [];
  rmPage.on('pageerror', (e) => rmErrors.push(e.message));
  await rmPage.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(1000);
  const rmWebgl = await rmPage.getAttribute('#world-of-mags', 'data-webgl-ready');
  report.reducedMotion = { webglReady: rmWebgl === 'true', runtimeErrors: rmErrors };
  if (rmErrors.length) report.summary.errors.push(`Reduced-motion errors: ${rmErrors.join('; ')}`);
  await rmCtx.close();

  report.summary.passed = report.summary.errors.length === 0;
} finally {
  await browser.close();
  server.close();
}

fs.writeFileSync(path.join(ROOT, 'docs/test-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));
console.log('WebGL:', JSON.stringify(report.webgl));
console.log('Viewports:', JSON.stringify(report.viewports.map((v) => ({ vp: v.viewport, ov: v.overflowX, webgl: v.webglReady, colors: v.uniqueColors, gold: v.goldPixels, errs: v.runtimeErrors.length }))));
console.log('Interactions:', JSON.stringify(report.interactions));
console.log('Downloads:', report.downloads.length, 'PDFs verified');
process.exit(report.summary.passed ? 0 : 1);
