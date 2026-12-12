import path from 'node:path';
import { homedir } from 'node:os';
import { spawn } from 'node:child_process';
import { readdir, writeFile } from 'node:fs/promises';
import { pages, root, reports, serve, executablePath } from './server.mjs';
import { resolveDependency } from './dependencies.mjs';

const tool = path.join(homedir(), '.agents/skills/hallmark/scripts/sloplint.mjs');
const deps = resolveDependency('puppeteer-core');
const environment = {...process.env, HALLMARK_PUPPETEER:deps, PUPPETEER_EXECUTABLE_PATH:executablePath};
const {origin, server} = await serve();
const sources = (await readdir(root)).filter(name => /\.(css|js)$/.test(name)).sort();
const files = [...pages, '404.html'];
const counts = new Map(files.map(page => [page, {FAIL:0, WARN:0, WAIVED:0, REFLEX:0}]));
let log = '';

async function run(args) {
  const child = spawn(process.execPath, [tool, ...args], {cwd:root, env:environment});
  let output = '';
  for (const stream of [child.stdout, child.stderr]) stream.on('data', data => {output += data.toString();});
  const code = await new Promise((resolve,reject) => {child.on('close', resolve);child.on('error', reject);});
  output = output.replaceAll(root, './');
  process.stdout.write(output);
  log += output;
  if (code || output.includes('sloplint: internal error') || /^\s+(?:FAIL|WARN|REFLEX|WAIVED)\s/m.test(output)) process.exitCode = code || 1;
  let current;
  for (const line of output.split('\n')) {
    if (!line.startsWith(' ')) {
      current = line.startsWith(origin + '/') ? line.slice(origin.length + 1) : line;
      continue;
    }
    const finding = line.match(/^\s+(FAIL|WARN|WAIVED|REFLEX)\s/);
    if (finding && counts.has(current)) counts.get(current)[finding[1]]++;
  }
  return output;
}
try {
  await run([...sources, ...pages, '--genre', 'editorial']);
  // Pass the stylesheet explicitly for the error page's root-relative link.
  await run([...sources, '404.html', '--genre', 'editorial']);
  const render = await run([...sources, '--genre', 'editorial', '--render', ...files.flatMap(page => ['--url', origin + '/' + page])]);
  if (!render.includes('render tier:') || render.includes('render tier not run')) process.exitCode = 1;
  await writeFile(path.join(reports, 'sloplint.log'), log);
  const table = ['| URL | FAIL | WARN | WAIVED | REFLEX |', '|---|---:|---:|---:|---:|'];
  for (const [page, row] of counts) table.push('| /' + page + ' | ' + Object.values(row).join(' | ') + ' |');
  await writeFile(path.join(reports, 'sloplint-summary.md'), '# Hallmark sweep\n\n' + table.join('\n') + '\n\n' + render.trim().split('\n').at(-1) + '\n');
} finally {
  server.close();
}
