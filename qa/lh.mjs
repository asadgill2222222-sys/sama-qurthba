import path from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dependency } from './dependencies.mjs';
import { reports, pages, serve, executablePath, artifactName } from './server.mjs';

const { default: lighthouse } = await dependency('lighthouse');
const { launch } = await dependency('chrome-launcher');
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const metrics = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'];
const routes = process.argv.slice(2).map(route => route === '/' ? 'index.html' : route.replace(/^\//, ''));
if (routes.some(route => !pages.includes(route))) throw Error('Unknown Lighthouse route');

const out = path.join(reports, 'lighthouse');
await mkdir(out, {recursive:true});
const {origin, server} = await serve();

async function audit(file) {
  const chrome = await launch({chromePath:executablePath, chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
  try {
    const {lhr} = await lighthouse(origin + '/' + file, {port:chrome.port, logLevel:'error', onlyCategories:categories});
    if (lhr.runtimeError) throw Error(lhr.runtimeError.message);
    const scores = Object.fromEntries(categories.map(key => [key, Math.round(lhr.categories[key].score * 100)]));
    const values = Object.fromEntries(metrics.map(key => [key, lhr.audits[key].numericValue]));
    const findings = Object.fromEntries(categories.map(key => [
      key, lhr.categories[key].auditRefs.filter(ref => ref.weight > 0).map(ref => lhr.audits[ref.id])
        .filter(item => typeof item.score === 'number' && item.score < 0.9)
        .map(item => ({id:item.id, title:item.title, score:item.score, details:item.details?.items}))
    ]));
    return {page:file, categories:scores, metrics:values, findings};
  } finally {
    await chrome.kill();
  }
}

try {
  const rows = [];
  for (const file of pages) {
    const target = path.join(out, artifactName(file) + '.json');
    let report;
    if (routes.length && !routes.includes(file)) {
      report = JSON.parse(await readFile(target, 'utf8'));
      if (report.page !== file) throw Error('Saved report route mismatch');
    } else {
      report = await audit(file);
      await writeFile(target, JSON.stringify(report, null, 2) + '\n');
    }
    const scores = report.categories;
    const cls = report.metrics['cumulative-layout-shift'];
    if (scores.performance < 95 || cls !== 0 || categories.slice(1).some(key => scores[key] !== 100)) process.exitCode = 1;
    const row = [file, ...categories.map(key => scores[key]), cls];
    console.log(row.join(' / '));
    rows.push('| ' + row.join(' | ') + ' |');
  }
  const table = ['# Mobile Lighthouse', '', '| Page | Performance | Accessibility | Best practices | SEO | CLS |', '|---|---:|---:|---:|---:|---:|', ...rows];
  await writeFile(path.join(reports, 'lighthouse-summary.md'), table.join('\n') + '\n');
} finally {
  server.close();
}
