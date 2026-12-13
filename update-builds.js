// update-builds.js — генерация heroBuilds.js на основе статистики Deadlock API
import fs from 'node:fs/promises';
import path from 'node:path';
import https from 'node:https';
import dns from 'node:dns';
import { items as itemsData } from './src/data/items.js';
import { heroes as heroesList } from './src/data/heroes.js';

dns.setDefaultResultOrder('ipv4first');

const API_HOST = 'api.deadlock-api.com';
const MIN_MATCHES = 50;
const DELAY_BETWEEN_REQUESTS = 1500;
const MAX_RETRIES = 4;

// Сколько брать из каждого тира (по цене)
// T1 = 800, T2 = 1600, T3 = 3200, T4 = 6400
const TIER_PLAN_OFFENSE = { 1: 3, 2: 3, 3: 3, 4: 2 }; // 11 предметов
const TIER_PLAN_DEFENSE = { 1: 3, 2: 3, 3: 2, 4: 1 }; // 9 предметов

const VITALITY_THREATS = {
  'Healbane': 'heal', 'Decay': 'heal', 'Inhibitor': 'heal',
  'Spirit Resilience': 'spirit', 'Spirit Shielding': 'spirit', 'Witchmail': 'spirit',
  'Bullet Resilience': 'bullet', 'Metal Skin': 'bullet', 'Return Fire': 'bullet', 'Battle Vest': 'bullet',
  'Unstoppable': 'control', 'Reactive Barrier': 'control', 'Debuff Reducer': 'control', 'Dispel Magic': 'control',
  'Fortitude': 'burst', 'Healing Booster': 'burst', 'Healing Nova': 'burst', 'Divine Barrier': 'burst',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function httpsGetJson(pathname) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: API_HOST,
      path: pathname,
      method: 'GET',
      headers: {
        'User-Agent': 'DeadlockBuilds/1.0 (fan site)',
        'Accept': 'application/json',
      },
      timeout: 20000,
    };
    const req = https.request(options, (res) => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error('Ошибка парсинга JSON')); }
      });
    });
    req.on('timeout', () => { req.destroy(new Error('Timeout')); });
    req.on('error', (err) => reject(err));
    req.end();
  });
}

async function fetchJsonWithRetry(pathname, attempt = 1) {
  try { return await httpsGetJson(pathname); }
  catch (err) {
    if (attempt < MAX_RETRIES) {
      const wait = 3000 * attempt;
      console.warn(`    ↻ повтор через ${wait}мс (${err.message})`);
      await sleep(wait);
      return fetchJsonWithRetry(pathname, attempt + 1);
    }
    throw err;
  }
}

// Определяем тир по цене
function getTier(cost) {
  if (cost <= 800) return 1;
  if (cost <= 1600) return 2;
  if (cost <= 3200) return 3;
  return 4;
}

// Отбор по тирам: в каждом тире сортируем по винрейту и берём N
function pickByTiers(pool, tierPlan, used) {
  const result = [];
  for (const tier of [1, 2, 3, 4]) {
    const count = tierPlan[tier] || 0;
    const tierItems = pool
      .filter((it) => it.tier === tier && !used.has(it.name))
      .sort((a, b) => b.winRate - a.winRate)
      .slice(0, count);
    tierItems.forEach((it) => { result.push(it); used.add(it.name); });
  }
  return result;
}

async function main() {
  console.log('📦 Загружаю предметы...');
  const itemsRaw = await fetchJsonWithRetry('/v1/assets/items?language=english');
  const ourItemNames = new Set(Object.keys(itemsData));
  const idToName = new Map();
  for (const it of itemsRaw) {
    if (it.id && it.name && ourItemNames.has(it.name)) idToName.set(it.id, it.name);
  }
  console.log(`✅ Совпало с нашими: ${idToName.size} предметов.\n`);

  await sleep(800);

  console.log('🦸 Загружаю героев...');
  const heroesRaw = await fetchJsonWithRetry('/v1/assets/heroes?language=english');
  const idToHero = new Map();
  for (const h of heroesRaw) if (h.id && h.name) idToHero.set(h.id, h.name);
  console.log(`✅ Найдено ${idToHero.size} героев.\n`);

  const newHeroBuilds = {};
  let processed = 0;

  for (const heroName of heroesList) {
    let heroId = null;
    for (const [id, name] of idToHero.entries()) {
      if (name === heroName) { heroId = id; break; }
    }
    if (!heroId) { console.warn(`  ⚠️ Нет ID для ${heroName}`); continue; }

    processed++;
    console.log(`  [${processed}/${heroesList.length}] → ${heroName} (${heroId})...`);

    let itemStats;
    try {
      itemStats = await fetchJsonWithRetry(`/v1/analytics/item-stats?hero_id=${heroId}`);
    } catch (err) {
      console.warn(`    ⚠️ Пропускаю ${heroName}: ${err.message}`);
      await sleep(DELAY_BETWEEN_REQUESTS);
      continue;
    }

    const enriched = [];
    for (const stat of itemStats) {
      const name = idToName.get(stat.item_id);
      if (!name) continue;
      const ourItem = itemsData[name];
      if (!ourItem) continue;
      const matches = stat.matches || 0;
      const wins = stat.wins || 0;
      if (matches < MIN_MATCHES) continue;
      enriched.push({
        name,
        category: ourItem.category,
        cost: ourItem.cost,
        tier: getTier(ourItem.cost),
        winRate: matches > 0 ? wins / matches : 0,
      });
    }

    // Offense: Weapon + Spirit, балансируем по тирам
    const offensePool = enriched.filter((it) => it.category === 'Weapon' || it.category === 'Spirit');
    const offenseUsed = new Set();
    const offense = pickByTiers(offensePool, TIER_PLAN_OFFENSE, offenseUsed).map((it) => it.name);

    // Defense: Vitality, балансируем по тирам + группируем по угрозам
    const defensePool = enriched.filter((it) => it.category === 'Vitality');
    const defensePicked = pickByTiers(defensePool, TIER_PLAN_DEFENSE, new Set());

    // Группируем подобранные defense по угрозам
    const defense = [];
    const usedDefense = new Set();
    for (const threat of ['heal', 'spirit', 'bullet', 'control', 'burst']) {
      const group = defensePicked
        .filter((it) => VITALITY_THREATS[it.name] === threat && !usedDefense.has(it.name));
      if (group.length > 0) {
        defense.push({ items: group.map((it) => it.name), vsThreat: threat, label: threat });
        group.forEach((it) => usedDefense.add(it.name));
      }
    }
    const anyItems = defensePicked.filter((it) => !usedDefense.has(it.name));
    if (anyItems.length > 0) {
      defense.push({ items: anyItems.map((it) => it.name), vsThreat: 'any', label: 'универсально' });
    }

    newHeroBuilds[heroName] = { offense, defense };

    await sleep(DELAY_BETWEEN_REQUESTS);
  }

  const heroRolesMap = {
    "Abrams": "Tank", "Apollo": "Carry", "Baba": "Support", "Bebop": "Tank",
    "Billy": "Assassin", "Calico": "Assassin", "Celeste": "Mage",
    "Deadman Danny": "Carry", "Drifter": "Assassin", "Dynamo": "Support",
    "Graves": "Carry", "Grey Talon": "Carry", "Haze": "Carry", "Holliday": "Carry",
    "Infernus": "Mage", "Ivy": "Support", "Kelvin": "Support", "Lady Geist": "Mage",
    "Lash": "Tank", "McGinnis": "Support", "Mina": "Carry", "Mirage": "Carry",
    "Mo & Krill": "Tank", "Nurse Harrow": "Support", "Paige": "Support",
    "Paradox": "Assassin", "Pocket": "Assassin", "Rat King": "Assassin",
    "Rem": "Support", "Seven": "Mage", "Shiv": "Tank", "Silver": "Carry",
    "Sinclair": "Mage", "Solomon": "Mage", "The Doorman": "Support",
    "Venator": "Assassin", "Victor": "Tank", "Vindicta": "Carry",
    "Violet": "Mage", "Viscous": "Tank", "Vyper": "Assassin",
    "Warden": "Tank", "Wraith": "Carry", "Yamato": "Assassin",
  };

  const roleTemplates = {
    Tank: { role: "Tank / Brawler", offense: ["Melee Lifesteal","Mystic Burst","Bullet Lifesteal","Spirit Lifesteal","Mystic Shot","Escalating Exposure","Surge of Power","Tankbuster","Leech","Colossus"], defense: [{ items: ["Extra Health","Extra Regen","Leech","Plated Armor","Healing Booster"], vsThreat: "any", label: "универсально" }] },
    Carry: { role: "Carry / DPS", offense: ["Rapid Rounds","Swift Striker","Active Reload","Bullet Lifesteal","Slowing Bullets","Spirit Shredder","Burst Fire","Titanic Magazine","Siphon Bullets","Mystic Shot"], defense: [{ items: ["Extra Health","Extra Regen","Leech","Plated Armor","Healing Booster"], vsThreat: "any", label: "универсально" }] },
    Mage: { role: "Mage / Spirit", offense: ["Extra Spirit","Mystic Burst","Duration Extender","Compress Cooldown","Improved Spirit","Surge of Power","Escalating Exposure","Mystic Reverb","Refresher","Boundless Spirit"], defense: [{ items: ["Extra Health","Extra Regen","Leech","Plated Armor","Healing Booster"], vsThreat: "any", label: "универсально" }] },
    Support: { role: "Support / Utility", offense: ["Extra Spirit","Mystic Burst","Duration Extender","Compress Cooldown","Improved Spirit","Surge of Power","Mystic Slow","Escalating Exposure","Refresher","Boundless Spirit"], defense: [{ items: ["Extra Health","Extra Regen","Leech","Plated Armor","Healing Booster"], vsThreat: "any", label: "универсально" }] },
    Assassin: { role: "Assassin / Burst", offense: ["Extra Spirit","Spirit Strike","Spirit Lifesteal","Mystic Burst","Slowing Hex","Surge of Power","Escalating Exposure","Tankbuster","Refresher","Boundless Spirit"], defense: [{ items: ["Extra Health","Extra Regen","Leech","Plated Armor","Healing Booster"], vsThreat: "any", label: "универсально" }] },
  };

  const fileContent = `// АВТОМАТИЧЕСКИ СГЕНЕРИРОВАНО ${new Date().toISOString().slice(0, 10)} (UTC)
// Данные: Deadlock API. Не редактировать вручную — запустите update-builds.js.

export const heroRoles = ${JSON.stringify(heroRolesMap, null, 2)};

export const heroBuilds = ${JSON.stringify(newHeroBuilds, null, 2)};

export const roleTemplates = ${JSON.stringify(roleTemplates, null, 2)};

export function getBuildForHero(heroName) {
  if (heroBuilds[heroName]) return heroBuilds[heroName];
  const role = heroRoles[heroName] || 'Carry';
  return roleTemplates[role];
}
`;

  const outPath = path.join(process.cwd(), 'src', 'data', 'heroBuilds.js');
  await fs.writeFile(outPath, fileContent, 'utf8');
  console.log(`\n✅ Готово! Обновлено героев: ${Object.keys(newHeroBuilds).length}`);
}

main().catch((err) => { console.error('❌ Ошибка:', err); process.exit(1); });