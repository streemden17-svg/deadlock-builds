// download-images.js — скачивает картинки героев и предметов в папку public
import fs from 'node:fs/promises';
import path from 'node:path';
import { heroImages } from './src/data/heroImages.js';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();
const CDN_HEROES = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/';
const CDN_ITEMS = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/items/';

// Заголовки, чтобы CDN принял нас за браузер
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
  console.log('\n🔍 Проверка URL:');
  const firstHero = Object.values(heroImages)[0];
  const firstItem = Object.values(itemImages)[0];
  console.log('   Герой:', CDN_HEROES + firstHero.split('/').pop());
  console.log('   Предмет:', CDN_ITEMS + firstItem.replace(/^\/items\//, ''));

  let ok = 0, fail = 0, skip = 0, error = 0;
  let processed = 0;

  const heroesDir = path.join(ROOT, 'public/heroes');
  await fs.mkdir(heroesDir, { recursive: true });

  const heroesList = Object.values(heroImages);
  console.log(`\n=== Героев: ${heroesList.length} ===`);

  for (const localPath of heroesList) {
    const filename = localPath.split('/').pop();
    const r = await download(CDN_HEROES + filename, heroesDir, filename);
    if (r === 'ok') ok++; else if (r === 'fail') fail++;
    else if (r === 'skip') skip++; else error++;
    processed++;
    if (processed % 10 === 0) console.log(`   [${processed}/${heroesList.length}] ✅${ok} ⏭${skip} ❌${fail} ⚠${error}`);
  }

  const itemsList = Object.values(itemImages);
  console.log(`\n=== Предметов: ${itemsList.length} ===`);
  processed = 0;

  for (const localPath of itemsList) {
    const relativePath = localPath.replace(/^\/items\//, '');
    const filename = path.basename(relativePath);
    const dir = path.join(ROOT, 'public/items', path.dirname(relativePath));
    await fs.mkdir(dir, { recursive: true });
    const r = await download(CDN_ITEMS + relativePath, dir, filename);
    if (r === 'ok') ok++; else if (r === 'fail') fail++;
    else if (r === 'skip') skip++; else error++;
    processed++;
    if (processed % 20 === 0) console.log(`   [${processed}/${itemsList.length}] ✅${ok} ⏭${skip} ❌${fail} ⚠${error}`);
  }

  console.log(`\n📊 Итог: скачано ${ok}, пропущено ${skip}, не найдено ${fail}, ошибок ${error}`);
}

main().catch((err) => {
  console.error('\n❌ КРИТИЧЕСКАЯ ОШИБКА:');
  console.error(err);
  process.exit(1);
});