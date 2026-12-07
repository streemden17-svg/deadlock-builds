// find-item-images.js — перебирает варианты имён файлов, находит рабочие и обновляет itemImages.js
import fs from 'node:fs/promises';
import path from 'node:path';
import { itemImages } from './src/data/itemImages.js';

const ROOT = process.cwd();
const CDN = 'https://assets-bucket.deadlock-api.com/assets-api-res/images/items/';

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Referer': 'https://deadlock-api.com/',
};

// Проблемные предметы + возможные варианты имён файлов (category/filename.png)
const VARIANTS = {
  "Stalker": ["weapon/backstabber.png", "weapon/stalker.png", "weapon/stalker_bullets.png"],
  "Ballistic Enchantment": ["weapon/bulletshredimbue.png", "weapon/ballistic_enchantment.png", "weapon/bullet_shredder_imbue.png"],
  "Sharpshooter": ["weapon/sharpshooter.png", "weapon/sharpshooter_bullets.png", "weapon/sniper.png"],
  "Armor Piercer": ["weapon/armor_piercing_rounds.png", "weapon/armor_piercer.png", "weapon/aprounds.png"],
  "Spellslinger": ["weapon/enchanted_holsters.png", "weapon/spellslinger.png", "weapon/holsters.png"],
  "Dispel Magic": ["vitality/debuff_remover.png", "vitality/dispel_magic.png", "vitality/debuff_reducer.png"],
  "Mystic Regeneration": ["spirit/mystic_regeneration.png", "spirit/mystic_regen.png"],
  "Mystic Expansion": ["spirit/magic_reach.png", "spirit/mystic_expansion.png", "spirit/reach.png"],
  "Compress Cooldown": ["spirit/improved_cooldown.png", "spirit/compress_cooldown.png", "spirit/cooldown.png"],
  "Silence Wave": ["spirit/silence_glyph.png", "spirit/silence_wave.png", "spirit/silence.png"],
  "Cursed Relic": ["spirit/curse.png", "spirit/cursed_relic.png", "spirit/relic.png"],
  "Golden Goose Egg": ["spirit/goose_egg.png", "spirit/golden_goose_egg.png", "spirit/egg.png"],
};

async function fileExists(p) { try { await fs.access(p); return true; } catch { return false; } }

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
    const localDir = path.join(ROOT, 'public/items');
    let saved = false;

    console.log(`\n🔍 ${itemName}`);
    for (const variant of variants) {
      const fullUrl = CDN + variant;
      const buf = await tryDownload(fullUrl);
      if (!buf) {
        console.log(`   ❌ ${variant}`);
        continue;
      }

      // Скачалось! Сохраняем
      const destDir = path.join(localDir, path.dirname(variant));
      const filename = path.basename(variant);
      await fs.mkdir(destDir, { recursive: true });
      await fs.writeFile(path.join(destDir, filename), buf);
      console.log(`   ✅ ${variant}`);

      // Обновляем путь в itemImages.js
      const regex = new RegExp(`("${itemName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s*:\\s*CDN_BASE\\s*\\+\\s*")[^"]+(")`);
      if (regex.test(content)) {
        content = content.replace(regex, `$1${variant}$2`);
        console.log(`   📝 Путь обновлён в itemImages.js`);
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
}

main().catch(console.error);