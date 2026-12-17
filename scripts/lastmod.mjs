// Writes lib/lastmod.json: the date of the last commit that changed each
// content and page source file. app/sitemap.ts reads it so <lastmod> holds a
// real change date for each URL instead of the build time.
//
// Runs before every build (npm "prebuild"). Where git history is missing,
// as in the Docker build, the committed file is kept. Files with uncommitted
// changes get today's date, so the file committed with them is already right.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = 'lib/lastmod.json';
const TRACKED = ['content/blog', 'lib', 'app', 'components'];

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

let shallow = new Set();
try {
  git(['rev-parse', '--git-dir']);
  const dir = git(['rev-parse', '--git-dir']).trim();
  if (existsSync(`${dir}/shallow`)) {
    shallow = new Set(readFileSync(`${dir}/shallow`, 'utf8').split('\n').filter(Boolean));
  }
} catch {
  console.log('lastmod: no git history, keeping', OUT);
  process.exit(0);
}

const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const dates = {};

// Newest commits first: the first date seen for a file is its last change.
// A shallow boundary commit lists every file, so it is skipped.
let current = null;
for (const line of git(['log', '--format=@%H %cs', '--name-only', '--', ...TRACKED]).split('\n')) {
  if (line.startsWith('@')) {
    const [hash, date] = line.slice(1).split(' ');
    current = shallow.has(hash) ? null : date;
  } else if (line && current && !(line in dates)) {
    dates[line] = current;
  }
}

const today = new Date().toISOString().slice(0, 10);
for (const line of git(['status', '--porcelain', '--untracked-files=all', '--', ...TRACKED]).split('\n')) {
  const file = line.slice(3).trim();
  if (file && !file.endsWith('lastmod.json')) dates[file] = today;
}

const out = {};
for (const file of Object.keys({ ...previous, ...dates }).sort()) {
  if (!existsSync(file) || file.endsWith('lastmod.json')) continue;
  out[file] = dates[file] ?? previous[file];
}
writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
console.log(`lastmod: ${Object.keys(out).length} files`);
