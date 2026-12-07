// fix-missing-item-images.js — находит и скачивает картинки для предметов, которых не хватает
import fs from 'node:fs/promises';
import path from 'node:path';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();
const API_URL = 'https://api.deadlock-api.com/v1/assets/items'; // если не сработает, попробуем другой адрес

// Заголовки, чтобы CDN принял нас за браузер
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'application/json',
};

async function fileExists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

async function main() {
  console.log('📡 Загружаю данные о предметах с API...');
  let itemsData;
  try {
    const res = await fetch(API_URL, { headers: HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    itemsData = await res.json();
  } catch (err) {
    console.error('❌ Не удалось загрузить API:', err.message);
    console.log('💡 Попробуй заменить API_URL в скрипте на: https://assets.deadlock-api.com/v2/items');
    return;
  }

  console.log(`✅ Загружено ${itemsData.length} предметов.`);

  // Строим карту: имя предмета -> объект с данными
  const itemsByName = new Map();
  for (const item of itemsData) {
    if (item.name) itemsByName.set(item.name, item);
  }

  let fixed = 0;
  let stillMissing = 0;

  for (const [itemName, oldPath] of Object.entries(itemImages)) {
    // Проверяем, существует ли файл локально
    const localRelative = oldPath.replace(/^\//, ''); // убираем ведущий слэш
    const fullPath = path.join(ROOT, 'public', localRelative);
    if (await fileExists(fullPath)) continue; // файл уже есть — пропускаем

    // Ищем предмет в API по точному имени
    const apiItem = itemsByName.get(itemName);
    if (!apiItem || !apiItem.image) {
      console.log(`❓ Не найден в API: ${itemName}`);
      stillMissing++;
      continue;
    }

    // Извлекаем относительный путь из URL картинки
    // Пример URL: https://assets-bucket.deadlock-api.com/assets-api-res/images/items/weapon/stalker.png
    const urlParts = apiItem.image.split('/images/items/');
    if (urlParts.length < 2) {
      console.log(`⚠️ Не удалось разобрать URL для ${itemName}: ${apiItem.image}`);
      stillMissing++;
      continue;
    }
    const newRelative = urlParts[1]; // weapon/stalker.png
    const newDestDir = path.join(ROOT, 'public/items', path.dirname(newRelative));
    const newFilename = path.basename(newRelative);

    // Скачиваем картинку
    try {
      const imgRes = await fetch(apiItem.image, { headers: HEADERS });
      if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      await fs.mkdir(newDestDir, { recursive: true });
      await fs.writeFile(path.join(newDestDir, newFilename), buf);
      console.log(`✅ Скачано: ${itemName} → ${newRelative}`);

      // Заменяем строку в itemImages.js
      const oldLine = `"${itemName}": CDN_BASE + "${oldPath.replace('/items/', '')}",`; // старый путь без /items/
      const newLine = `"${itemName}": CDN_BASE + "${newRelative}",`;
      // Простая замена: читаем файл, заменяем, записываем
      const itemImagesPath = path.join(ROOT, 'src/data/itemImages.js');
      let content = await fs.readFile(itemImagesPath, 'utf8');
      if (content.includes(oldLine)) {
        content = content.replace(oldLine, newLine);
        await fs.writeFile(itemImagesPath, content);
        console.log(`   📝 Обновлён путь в itemImages.js`);
      } else {
        console.log(`   ⚠️ Не удалось найти строку для замены: ${oldLine}`);
      }
      fixed++;
    } catch (err) {
      console.log(`❌ Ошибка скачивания ${itemName}: ${err.message}`);
      stillMissing++;
    }
  }

  console.log(`\n📊 Итог: исправлено ${fixed}, всё ещё без картинок ${stillMissing}`);
}

main().catch(console.error);