// find-item-images.js — перебирает варианты имён файлов для оставшихся 4 предметов
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const CDN = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/items/';

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Referer': 'https://deadlock-api.com/',
};

// Только оставшиеся 4 проблемных предмета + все возможные варианты имён
const VARIANTS = {
  "Ballistic Enchantment": [
    "weapon/bulletshredimbue.png",
    "weapon/ballistic_enchantment.png",
    "weapon/bullet_shredder_imbue.png",
    "weapon/upgrade_bulletshredimbue.png",
    "weapon/ballisticenchantment.png",
    "weapon/bullet_shred_imbue.png",
    "weapon/shredding_imbue.png",
  ],
  "Sharpshooter": [
    "weapon/sharp_shooter.png",
    "weapon/sharpshooter.png",
    "weapon/sharp_shooter_bullets.png",
    "weapon/sharpshooter_bullets.png",
    "weapon/sniper.png",
    "weapon/marksman.png",
  ],
  "Spellslinger": [
    "weapon/spellslinger_headshots.png",
    "weapon/spellslinger.png",
    "weapon/enchanted_holsters.png",
    "weapon/enchantedholsters.png",
    "weapon/spell_slinger.png",
  ],
  "Mystic Expansion": [
    "spirit/mystic_expansion.png",
    "spirit/mystic_reach.png",
    "spirit/magic_reach.png",
    "spirit/mysticexpansion.png",
    "spirit/expanded_magic.png",
    "spirit/increased_reach.png",
  ],
};

async function tryDownload(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { headers: HEADERS, signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer());
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

async function main() {
  const itemImagesPath = path.join(ROOT, 'src/data/itemImages.js');
  let content = await fs.readFile(itemImagesPath, 'utf8');
  let fixed = 0, failed = 0;

  for (const [itemName, variants] of Object.entries(VARIANTS)) {
    console.log(`\n🔍 ${itemName}`);
    let saved = false;

    for (const variant of variants) {
      const buf = await tryDownload(CDN + variant);
      if (!buf) {
        console.log(`   ❌ ${variant}`);
        continue;
      }

      // Скачалось — сохраняем файл
      const destDir = path.join(ROOT, 'public/items', path.dirname(variant));
      const filename = path.basename(variant);
      await fs.mkdir(destDir, { recursive: true });
      await fs.writeFile(path.join(destDir, filename), buf);
      console.log(`   ✅ ${variant}`);

      // Обновляем путь в itemImages.js
      const escaped = itemName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`("${escaped}"\\s*:\\s*CDN_BASE\\s*\\+\\s*")[^"]+(")`);
      if (regex.test(content)) {
        content = content.replace(regex, `$1${variant}$2`);
        console.log(`   📝 Путь обновлён в itemImages.js`);
      } else {
        console.log(`   ⚠️  Не нашёл строку в itemImages.js для ${itemName}`);
      }
      saved = true;
      fixed++;
      break;
    }

    if (!saved) {
      console.log(`   ⚠️  Ни один вариант не сработал`);
      failed++;
    }
  }

  await fs.writeFile(itemImagesPath, content);
  console.log(`\n📊 Итог: исправлено ${fixed}, не удалось ${failed}`);

  if (failed > 0) {
    console.log('\n💡 Если всё ещё не находится — эти 4 предмета, скорее всего,');
    console.log('   ещё не имеют готовых иконок на CDN. Оставляем заглушки с буквами.');
  }
}

main().catch(console.error);