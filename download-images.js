// download-images.js — скачивает все картинки героев и предметов в папку public
import fs from 'node:fs/promises';
import path from 'node:path';
import { heroImages } from './src/data/heroImages.js';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();

async function download(url, destDir, filename) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(`❌ ${res.status}: ${filename}`);
      return;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(path.join(destDir, filename), buf);
    console.log(`✅ ${filename}`);
  } catch (err) {
    console.log(`⚠️  ${filename}: ${err.message}`);
  }
}

async function main() {
  const heroesDir = path.join(ROOT, 'public/heroes');
  await fs.mkdir(heroesDir, { recursive: true });

  console.log('\n=== Скачиваю героев ===\n');
  for (const url of Object.values(heroImages)) {
    const filename = url.split('/').pop();
    await download(url, heroesDir, filename);
  }

  console.log('\n=== Скачиваю предметы ===\n');
  for (const url of Object.values(itemImages)) {
    const relativePath = url.split('/images/items/').pop();
    const destDir = path.join(ROOT, 'public/items', path.dirname(relativePath));
    const filename = path.basename(relativePath);
    await fs.mkdir(destDir, { recursive: true });
    await download(url, destDir, filename);
  }

  console.log('\n✅ Готово! Проверь папку public/');
}

main();