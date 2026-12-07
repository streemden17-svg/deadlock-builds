// fix-images-from-deadlock-io.js — пробует найти картинки для недостающих предметов через deadlock.io
import fs from 'node:fs/promises';
import path from 'node:path';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();
const INDEX_URL = 'https://deadlock.io/api/v1/index.json'; // Индексный файл
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' };

async function fileExists(p) { try { await fs.access(p); return true; } catch { return false; } }

async function main() {
  console.log('📡 Загружаю индекс deadlock.io...');
  let index;
  try {
    const res = await fetch(INDEX_URL, { headers: HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    index = await res.json();
  } catch (err) {
    console.error('❌ Не удалось загрузить индекс deadlock.io:', err.message);
    return;
  }

  // Ищем в индексе ссылку на файл с предметами
  console.log('🔍 Ищу файл с предметами в индексе...');
  // Структура индекса может быть разной, но обычно там есть ключи вроде "items"
  const itemsFileUrl = index.items || index.item || index.shop_items; 
  if (!itemsFileUrl) {
    console.error('❌ Не удалось найти ссылку на файл предметов в индексе. Проверьте структуру:', JSON.stringify(index).slice(0, 500));
    return;
  }

  console.log(`✅ Найден файл предметов: ${itemsFileUrl}`);
  const itemsRes = await fetch(itemsFileUrl, { headers: HEADERS });
  if (!itemsRes.ok) { console.error(`❌ Ошибка загрузки файла предметов: HTTP ${itemsRes.status}`); return; }
  const itemsData = await itemsRes.json();

  // Приводим данные к виду: имя -> URL картинки
  const imageUrlByName = new Map();
  // Структура itemsData может быть массивом или объектом. Попробуем оба варианта.
  const itemsArray = Array.isArray(itemsData) ? itemsData : Object.values(itemsData);
  for (const item of itemsArray) {
    if (item.name && (item.image || item.image_url || item.icon)) {
      imageUrlByName.set(item.name, item.image || item.image_url || item.icon);
    }
  }
  console.log(`📦 Загружено ${imageUrlByName.size} предметов с картинками.`);

  let fixed = 0, notFound = 0;
  for (const [itemName, oldPath] of Object.entries(itemImages)) {
    const localPath = path.join(ROOT, 'public', oldPath.replace(/^\//, ''));
    if (await fileExists(localPath)) continue; // Уже есть

    const fullImageUrl = imageUrlByName.get(itemName);
    if (!fullImageUrl) { console.log(`❓ Нет картинки на deadlock.io: ${itemName}`); notFound++; continue; }

    // Скачиваем и сохраняем
    try {
      const imgRes = await fetch(fullImageUrl, { headers: HEADERS });
      if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      const destDir = path.dirname(localPath);
      await fs.mkdir(destDir, { recursive: true });
      await fs.writeFile(localPath, buf);
      console.log(`✅ Скачано: ${itemName} → ${oldPath}`);
      fixed++;
    } catch (err) {
      console.log(`❌ Ошибка ${itemName}: ${err.message}`);
      notFound++;
    }
  }
  console.log(`\n📊 Итог: исправлено ${fixed}, не найдено ${notFound}`);
}

main().catch(console.error);