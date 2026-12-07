// download-images.js — скачивает картинки героев и предметов в папку public
import fs from 'node:fs/promises';
import path from 'node:path';
import { heroImages } from './src/data/heroImages.js';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();
const CDN_HEROES = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/';
const CDN_ITEMS = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/items/';

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Referer': 'https://deadlock-api.com/',
  'Accept': 'image/png,image/*,*/*;q=0.8',
};

async function fileExists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

async function download(url, destDir, filename) {
  const fullPath = path.join(destDir, filename);
  if (await fileExists(fullPath)) return 'skip';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { headers: HEADERS, signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return 'fail';
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(fullPath, buf);
    return 'ok';
  } catch {
    clearTimeout(timeout);
    return 'error';
  }
}

async function main() {
  let ok = 0, fail = 0, skip = 0, error = 0;
  const missing = [];

  // === ГЕРОИ ===
  const heroesDir = path.join(ROOT, 'public/heroes');
  await fs.mkdir(heroesDir, { recursive: true });
  const heroesList = Object.entries(heroImages);
  console.log(`\n=== Героев: ${heroesList.length} ===`);

  for (const [heroName, localPath] of heroesList) {
    const filename = localPath.split('/').pop();
    const r = await download(CDN_HEROES + filename, heroesDir, filename);
    if (r === 'ok') ok++;
    else if (r === 'fail') { fail++; missing.push(`ГЕРОЙ: ${heroName} (${filename})`); }
    else if (r === 'skip') skip++;
    else { error++; missing.push(`ГЕРОЙ: ${heroName} (${filename}) [ошибка сети]`); }
  }

  // === ПРЕДМЕТЫ ===
  const itemsList = Object.entries(itemImages);
  console.log(`\n=== Предметов: ${itemsList.length} ===`);

  for (const [itemName, localPath] of itemsList) {
    const relativePath = localPath.replace(/^\/items\//, '');
    const filename = path.basename(relativePath);
    const dir = path.join(ROOT, 'public/items', path.dirname(relativePath));
    await fs.mkdir(dir, { recursive: true });
    const r = await download(CDN_ITEMS + relativePath, dir, filename);
    if (r === 'ok') ok++;
    else if (r === 'fail') { fail++; missing.push(`ПРЕДМЕТ: ${itemName} (${relativePath})`); }
    else if (r === 'skip') skip++;
    else { error++; missing.push(`ПРЕДМЕТ: ${itemName} (${relativePath}) [ошибка сети]`); }
  }

  console.log(`\n📊 Итог: скачано ${ok}, пропущено ${skip}, не найдено ${fail}, ошибок ${error}`);

  if (missing.length > 0) {
    console.log('\n❌ Не найдены:');
    missing.forEach(m => console.log('   ' + m));
  }
}

main().catch((err) => {
  console.error('\n❌ КРИТИЧЕСКАЯ ОШИБКА:');
  console.error(err);
  process.exit(1);
});