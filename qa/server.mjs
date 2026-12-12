import http from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const reports = fileURLToPath(new URL('./reports/', import.meta.url));
export const pages = [
  'index.html',
  'services.html',
  'services/electrical-supplies.html',
  'services/sanitaryware-bathrooms.html',
  'services/water-heaters.html',
  'how-it-works.html',
  'choosing-well.html',
  'bathroom-lighting-ideas.html',
  'about.html',
  'faq.html',
  'contact.html',
];
export const artifactName = route => route.replace(/\.html$/, '').replaceAll('/', '-');
export const executablePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const files = new Set([...pages, '404.html', 'site.css', 'site.js', 'favicon.svg', 'robots.txt', 'sitemap.xml']);
const assets = /^(?:fonts\/[\w-]+\.woff2|images\/[\w-]+\.(?:webp|jpg))$/;
const mime = {
  html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', webp:'image/webp',
  woff2:'font/woff2', svg:'image/svg+xml', jpg:'image/jpeg', xml:'application/xml', txt:'text/plain',
};

export async function serve() {
  await mkdir(reports, {recursive:true});
  const server = http.createServer(async (req, res) => {
    try {
      const {pathname} = new URL(req.url, 'http://localhost');
      const relative = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
      if (!files.has(relative) && !assets.test(relative)) throw Error('Outside published site');
      const file = path.join(root, relative);
      const info = await stat(file);
      if (!info.isFile()) throw Error('Expected a file');
      const data = req.method === 'HEAD' ? undefined : await readFile(file);
      res.writeHead(200, {'content-type':mime[path.extname(file).slice(1)], 'content-length':info.size});
      res.end(data);
    } catch {
      // Exercise the root-relative links in the error document at the requested URL.
      const body = req.method === 'HEAD' ? undefined : await readFile(path.join(root, '404.html')).catch(() => '');
      res.writeHead(404, {'content-type':mime.html}).end(body);
    }
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  return {server, origin:'http://127.0.0.1:' + server.address().port};
}
export const mobile = width => ({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {origin} = await serve();
  console.log(origin);
}
