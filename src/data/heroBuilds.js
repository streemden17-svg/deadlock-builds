// Сборки героев: core (обязательные) + flex (подбираются под угрозы врагов).
// flex — массив объектов: { items: [...], vsThreat: '...', label: '...' }
//   vsThreat должен совпадать с категорией из heroThreats.js
//   items — по приоритету, первый подходящий берётся

export const heroRoles = {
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

// Базовые flex-наборы по ролям (используются, если у героя нет индивидуального)
const roleFlex = {
  Tank: [
    { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
  ],
  Carry: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Tankbuster", "Slowing Bullets"], vsThreat: "tank", label: "против танков" },
    { items: ["Slowing Bullets", "Stalker"], vsThreat: "mobility", label: "против мобильных" },
  ],
  Mage: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
  ],
  Support: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
  ],
  Assassin: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Slowing Hex"], vsThreat: "mobility", label: "против мобильных" },
  ],
};

// Индивидуальные сборки — приоритет над шаблонами по ролям
export const heroBuilds = {
  "Abrams": {
    role: "Tank / Brawler",
    core: ["Extra Health", "Extra Regen", "Spirit Lifesteal"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Mystic Shot", "Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Haze": {
    role: "Carry / DPS",
    core: ["Basic Magazine", "Rapid Rounds", "Swift Striker"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster", "Slowing Bullets"], vsThreat: "tank", label: "против танков" },
      { items: ["Slowing Bullets", "Stalker"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Infernus": {
    role: "Damage over time",
    core: ["Extra Spirit", "Mystic Burst", "Mystic Shot"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Duration Extender", "Improved Spirit"], vsThreat: "tank", label: "против танков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    ],
  },
  "Lady Geist": {
    role: "Mage / Lifesteal",
    core: ["Extra Spirit", "Mystic Burst", "Bullet Resist Shredder"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Improved Spirit", "Escalating Exposure"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "McGinnis": {
    role: "Turret / Utility",
    core: ["Extra Health", "Extra Regen", "Battle Vest"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Healing Booster", "Healing Nova"], vsThreat: "burst", label: "против бурста" },
    ],
  },
  "Seven": {
    role: "AoE / Lightning",
    core: ["Extra Spirit", "Mystic Regeneration", "Compress Cooldown"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Duration Extender", "Escalating Exposure"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Vindicta": {
    role: "Sniper",
    core: ["Basic Magazine", "High-Velocity Rounds", "Long Range"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster", "Slowing Bullets"], vsThreat: "tank", label: "против танков" },
      { items: ["Slowing Bullets", "Stalker"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Wraith": {
    role: "Assassin / Carry",
    core: ["Basic Magazine", "Rapid Rounds", "Swift Striker"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Slowing Bullets", "Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Dynamo": {
    role: "Support / Tank",
    core: ["Extra Health", "Extra Regen", "Sprint Boots"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    ],
  },
  "Yamato": {
    role: "Assassin / Tank",
    core: ["Extra Spirit", "Melee Lifesteal", "Spirit Strike"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Slowing Hex"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Bebop": {
    role: "Tank / Initiatior",
    core: ["Extra Health", "Extra Regen", "Battle Vest"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Shiv": {
    role: "Tank / Assassin",
    core: ["Extra Health", "Extra Regen", "Spirit Lifesteal"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Slowing Hex"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Kelvin": {
    role: "Support / Control",
    core: ["Extra Health", "Extra Regen", "Healing Rite"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    ],
  },
  "Pocket": {
    role: "Assassin / Burst",
    core: ["Extra Spirit", "Mystic Burst", "Spirit Strike"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Spirit Snatch", "Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Lash": {
    role: "Tank / Initiator",
    core: ["Extra Health", "Extra Regen", "Battle Vest"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Slowing Hex"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Mo & Krill": {
    role: "Tank / Brawler",
    core: ["Extra Health", "Extra Regen", "Spirit Lifesteal"],
    flex: [
      { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Viscous": {
    role: "Tank / Mobility",
    core: ["Extra Health", "Extra Regen", "Sprint Boots"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Warden": {
    role: "Tank / Brawler",
    core: ["Extra Health", "Extra Regen", "Battle Vest"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster"], vsThreat: "tank", label: "против танков" },
    ],
  },
  "Grey Talon": {
    role: "Carry / Sniper",
    core: ["Basic Magazine", "High-Velocity Rounds", "Long Range"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster", "Slowing Bullets"], vsThreat: "tank", label: "против танков" },
      { items: ["Stalker"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Paradox": {
    role: "Assassin / Control",
    core: ["Extra Spirit", "Mystic Burst", "Duration Extender"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Slowing Hex"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Mirage": {
    role: "Carry / Mobility",
    core: ["Basic Magazine", "Rapid Rounds", "Swift Striker"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Tankbuster", "Slowing Bullets"], vsThreat: "tank", label: "против танков" },
      { items: ["Stalker"], vsThreat: "mobility", label: "против мобильных" },
    ],
  },
  "Ivy": {
    role: "Support / Utility",
    core: ["Extra Health", "Extra Regen", "Sprint Boots"],
    flex: [
      { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
      { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
      { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
      { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
      { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    ],
  },
};

// Дополнительные роли для остальных героев (используется, если нет индивидуальной сборки)
export const roleTemplates = {
  Tank: {
    role: "Tank / Brawler",
    core: ["Extra Health", "Extra Regen", "Battle Vest"],
    flex: roleFlex.Tank,
  },
  Carry: {
    role: "Carry / DPS",
    core: ["Basic Magazine", "Rapid Rounds", "Swift Striker"],
    flex: roleFlex.Carry,
  },
  Mage: {
    role: "Mage / Spirit",
    core: ["Extra Spirit", "Mystic Burst", "Duration Extender"],
    flex: roleFlex.Mage,
  },
  Support: {
    role: "Support / Utility",
    core: ["Extra Health", "Extra Regen", "Healing Rite"],
    flex: roleFlex.Support,
  },
  Assassin: {
    role: "Assassin / Burst",
    core: ["Extra Spirit", "Spirit Strike", "Spirit Lifesteal"],
    flex: roleFlex.Assassin,
  },
};

// Главная функция: получить сборку героя (индивидуальную или по роли)
export function getBuildForHero(heroName) {
  if (heroBuilds[heroName]) return heroBuilds[heroName];
  const role = heroRoles[heroName] || "Carry";
  return roleTemplates[role];
}