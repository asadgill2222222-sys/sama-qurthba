import path from 'node:path';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, reports, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const files = [...pages, '404.html'];
const {server, origin} = await serve();
const issues = [];
let browser;

async function inspectDiscovery() {
  const robots = await (await fetch(origin + '/robots.txt')).text();
  const sitemap = new URL(robots.match(/^Sitemap:\s*(\S+)/mi)[1]);
  if (!/^User-agent:\s*\*\s+Allow:\s*\/\s*$/mi.test(robots) || sitemap.pathname !== '/sitemap.xml') issues.push('Incorrect robots.txt');
  const xml = await (await fetch(origin + '/sitemap.xml')).text();
  const actual = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const expected = pages.map(file => sitemap.origin + '/' + (file === 'index.html' ? '' : file));
  if (actual.length !== expected.length || expected.some(url => !actual.includes(url))) issues.push('Incorrect sitemap URLs');
  return sitemap.origin;
}

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  return errors;
}

async function inspectReferences({file, pages, liveOrigin, preview}) {
  const errors = [];
  const urls = new Set();
  const missing = file === '404.html';
  const canonical = liveOrigin + '/' + (file === 'index.html' ? '' : file);
  const description = document.querySelector('meta[name="description"]')?.content;
  const metadata = {
    'theme-color':getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(),
    'og:type':'website', 'og:site_name':'Sama Qurthba Electrical & Sanitary Ware',
    'og:title':document.title, 'og:description':description, 'og:url':canonical, 'og:locale':'en_AE',
    'og:image':preview, 'og:image:width':'1200', 'og:image:height':'630',
    'twitter:card':'summary_large_image', 'twitter:title':document.title,
    'twitter:description':description, 'twitter:image':preview,
  };
  if (missing) metadata.robots = 'noindex';
  const canonicals = document.querySelectorAll('link[rel="canonical"]');
  if (canonicals.length !== 1 || canonicals[0].getAttribute('href') !== canonical) errors.push('Incorrect canonical');
  for (const key of ['description', 'og:image:alt', ...Object.keys(metadata)]) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const tags = document.head.querySelectorAll(`meta[${attr}="${key}"]`);
    if (tags.length !== 1 || !tags[0].content.trim() || (key in metadata && tags[0].content !== metadata[key])) errors.push('Incorrect ' + key);
  }
  if (missing) {
    for (const el of document.querySelectorAll('[href],[src]')) {
      const value = el.getAttribute('href') ?? el.getAttribute('src');
      if (!/^(?:\/(?!\/)|https:\/\/|tel:)/.test(value)) errors.push('Relative 404 URL ' + value);
    }
    for (const link of ['/index.html','/services.html','/contact.html']) {
      if (!document.querySelector(`main a[href="${link}"]`)) errors.push('Missing recovery link ' + link);
    }
  }
  const expected = new URL('https://wa.me/971509863621');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
      // Check the published canonical and preview paths against this local build.
      if (url.origin === liveOrigin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello Sama Qurthba, I'd like to")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971509863621') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=SAMA%20QURTHBA%20ELECTRICAL%20%26%20SANITARY%20WARE%20TRADING%20LLC&query_place_id=ChIJlVGgvKBZXz4RhC9Ot4ruePs') errors.push('Incorrect Maps link');
    if (url.origin === location.origin) urls.add(url.href);
    else if (isLink && url.protocol !== 'tel:' && !['wa.me','www.google.com'].includes(url.hostname)) errors.push('Unexpected link ' + value);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  const floating = document.querySelector('a.float');
  if (!floating || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with Sama Qurthba Electrical & Sanitary Ware on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const enquirySubject = document.querySelector('.hero.home') ? 'Home' : document.querySelector('h1').textContent.trim();
  const pageName = missing ? '404' : enquirySubject.toLowerCase();
  const enquiry = missing ? "Hello Sama Qurthba, I'd like to find a page that returned a 404 error." : "Hello Sama Qurthba, I'd like to ask about " + enquirySubject + ".";
  if (!floating || new URL(floating.href).searchParams.get('text') !== enquiry) errors.push('Incorrect floating enquiry');
  for(const a of document.querySelectorAll('a[href*="wa.me"]')) {
    if (!new URL(a.href).searchParams.get('text')?.toLowerCase().includes(pageName)) errors.push('Missing page in prefill');
  }
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length > 1 || ratings.length && !document.querySelector('.closing').innerText.includes(ratings[0][0])) errors.push('Misplaced rating');
  const tel = document.querySelector('.closing a[href="tel:+971509863621"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const el of document.querySelectorAll('.hero-copy,.hero-copy h1,.hero-copy p,.hero-copy a,header .word,header .toggle')){
    const style=getComputedStyle(el);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none' || style.boxShadow!=='none') errors.push('Hero text backing');
  }
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = pages.map(page => '/' + page);
  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (file.startsWith('services/')) {
    for (const selector of ['.spread','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (![3,4].includes(document.querySelectorAll('.step').length) || document.querySelectorAll('details').length < 5) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello Sama Qurthba, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectLoading(missing) {
  const errors = [];
  await document.fonts.ready;
  const resources = performance.getEntriesByType('resource');
  const fonts = [...document.querySelectorAll('link[rel="preload"][as="font"]')];
  if (fonts.length !== 2 || fonts.some(link => !link.hasAttribute('crossorigin') || link.type !== 'font/woff2' ||
      resources.filter(r => r.name === link.href).length !== 1)) errors.push('Font preloads');
  if ([...document.fonts].some(face => face.status !== 'loaded' || face.display !== 'swap')) errors.push('Font loading');
  if (!document.querySelector('script[src$="site.js"][defer]')) errors.push('Missing deferred script');
  if (missing) return errors;

  const image = document.querySelector('.hero picture img');
  if (!image) return [...errors, 'Missing hero image'];
  await image.decode();
  const sources = [...image.parentElement.querySelectorAll('source')];
  const variants = sources.length ? sources : [image];
  const preloads = [...document.querySelectorAll('link[rel="preload"][as="image"]')];
  if (preloads.length !== variants.length || variants.some(source => !preloads.some(link =>
    (link.media || 'all') === (source.media || 'all') && link.imageSrcset === source.srcset &&
    link.imageSizes === source.sizes && link.fetchPriority === 'high'))) errors.push('Mismatched hero preload');
  if (preloads.filter(link => matchMedia(link.media || 'all').matches).length !== 1) errors.push('Overlapping or missing image media query');
  const candidates = new Set([...sources, image].flatMap(source =>
    source.srcset.split(',').map(item => new URL(item.trim().split(/\s+/)[0], document.baseURI).href)));
  const requests = resources.filter(r => candidates.has(r.name));
  if (requests.length !== 1 || requests[0].name !== image.currentSrc) errors.push('Expected one hero request for ' + image.currentSrc);
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    (await page.evaluate(inspectLayout)).forEach(report);
    (await page.evaluate(inspectContrast)).forEach(report);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  const liveOrigin = await inspectDiscovery();
  const previewPath = 'images/whatsapp-preview.jpg';
  const jpeg = await readFile(new URL('../' + previewPath, import.meta.url));
  const preview = liveOrigin + '/' + previewPath + '?v=' + createHash('sha256').update(jpeg).digest('hex').slice(0, 8);
  browser = await chromium.launch({timeout:90000,executablePath,args:['--no-sandbox']});
  for (const file of files) {
    const references = {file, pages, liveOrigin, preview};
    const route = '/' + file;
    const missing = file === '404.html';
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => {
        if (!response.request().isNavigationRequest() && response.status() >= 400) report(response.status() + ' ' + response.url());
      });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      const response = await page.goto(origin + route);
      if (response.status() !== 200) report('Unexpected status ' + response.status());
      (await page.evaluate(inspectLoading, missing)).forEach(report);
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      if (width === widths[0]) (await page.evaluate(inspectReferences, references)).forEach(report);
      if (missing) {
        const nested = await page.goto(origin + '/services/unknown/missing.html');
        if (nested.status() !== 404) report('Expected a nested 404');
        (await page.evaluate(inspectLoading, true)).forEach(report);
        (await page.evaluate(inspectReferences, references)).forEach(report);
        (await page.evaluate(inspectLayout)).forEach(report);
        (await page.evaluate(inspectContrast)).forEach(report);
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      if (!missing) {
        await page.evaluate(() => scrollTo(0, document.querySelector('.hero').getBoundingClientRect().bottom + 10));
        await floating.waitFor({state:'visible'});
        if (await floating.evaluate(el => el.inert)) report('Floating link inert after hero');
        (await page.evaluate(inspectLayout)).forEach(report);
      }
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await floating.waitFor({state:'hidden'});
      await inspectDetails(page, report, servicePage);
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    console.log(route, widths.join('/'));
  }
  // Home switches crops exactly at a square viewport. Use a cold page on each side.
  for (const width of [799, 800, 1280]) {
    const page = await browser.newPage({viewport:{width,height:800}});
    await page.goto(origin + '/');
    (await page.evaluate(inspectLoading, false)).forEach(message => issues.push('/ ' + width + ': ' + message));
    const currentSrc = await page.locator('.hero img').evaluate(img => img.currentSrc);
    if (!currentSrc.includes(width < 800 ? 'hero-mobile-' : 'hero-wide-')) issues.push('Wrong home crop at ' + width);
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}
const summary = issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + files.length + ' pages, including rendered contrast, links, loading and nested 404s';
await writeFile(path.join(reports, 'check.log'), summary + '\n');
console.log(summary);
process.exitCode = issues.length ? 1 : 0;
