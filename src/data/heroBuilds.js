// ============================================================
// РОЛИ ГЕРОЕВ — каждому герою присвоена роль.
// Если хочешь поменять роль — просто измени значение.
// ============================================================
export const heroRoles = {
  "Abrams": "Tank",
  "Apollo": "Carry",
  "Baba": "Support",
  "Bebop": "Tank",
  "Billy": "Assassin",
  "Calico": "Assassin",
  "Celeste": "Mage",
  "Deadman Danny": "Carry",
  "Drifter": "Assassin",
  "Dynamo": "Support",
  "Graves": "Carry",
  "Grey Talon": "Carry",
  "Haze": "Carry",
  "Holliday": "Carry",
  "Infernus": "Mage",
  "Ivy": "Support",
  "Kelvin": "Support",
  "Lady Geist": "Mage",
  "Lash": "Tank",
  "McGinnis": "Support",
  "Mina": "Carry",
  "Mirage": "Carry",
  "Mo & Krill": "Tank",
  "Nurse Harrow": "Support",
  "Paige": "Support",
  "Paradox": "Assassin",
  "Pocket": "Assassin",
  "Rat King": "Assassin",
  "Rem": "Support",
  "Seven": "Mage",
  "Shiv": "Tank",
  "Silver": "Carry",
  "Sinclair": "Mage",
  "Solomon": "Mage",
  "The Doorman": "Support",
  "Venator": "Assassin",
  "Victor": "Tank",
  "Vindicta": "Carry",
  "Violet": "Mage",
  "Viscous": "Tank",
  "Vyper": "Assassin",
  "Warden": "Tank",
  "Wraith": "Carry",
  "Yamato": "Assassin"
};

// ============================================================
// ШАБЛОНЫ СБОРОК ПО РОЛЯМ — что собирают как ядро.
// Это используется, если для героя нет индивидуальной сборки ниже.
// ============================================================
export const roleTemplates = {
  "Tank": {
    role: "Tank / Brawler",
    core: [
      "Extra Health", "Extra Regen", "Spirit Lifesteal",
      "Battle Vest", "Healbane", "Reactive Barrier",
      "Metal Skin", "Leech", "Unstoppable"
    ]
  },
  "Carry": {
    role: "Carry / DPS",
    core: [
      "Basic Magazine", "Rapid Rounds", "Swift Striker",
      "Intensifying Magazine", "Bullet Lifesteal", "Slowing Bullets",
      "Spirit Shredder", "Titanic Magazine", "Siphon Bullets"
    ]
  },
  "Mage": {
    role: "Mage / Spirit",
    core: [
      "Extra Spirit", "Mystic Burst", "Mystic Shot",
      "Duration Extender", "Improved Spirit", "Mystic Slow",
      "Surge of Power", "Escalating Exposure", "Boundless Spirit"
    ]
  },
  "Support": {
    role: "Support / Utility",
    core: [
      "Extra Health", "Extra Regen", "Sprint Boots",
      "Healing Rite", "Healing Booster", "Reactive Barrier",
      "Healing Nova", "Rescue Beam", "Divine Barrier"
    ]
  },
  "Assassin": {
    role: "Assassin / Burst",
    core: [
      "Extra Spirit", "Melee Lifesteal", "Spirit Strike",
      "Slowing Hex", "Spirit Lifesteal", "Healbane",
      "Silence Wave", "Leech", "Refresher"
    ]
  }
};

// ============================================================
// ИНДИВИДУАЛЬНЫЕ СБОРКИ — приоритет над шаблоном роли.
// Здесь только те герои, у которых мы прописали сборку вручную.
// ============================================================
export const heroBuilds = {
  "Abrams": {
    role: "Tank / Brawler",
    core: [
      "Extra Health", "Extra Regen", "Spirit Lifesteal",
      "Battle Vest", "Healbane", "Reactive Barrier",
      "Mystic Shot", "Bullet Resilience", "Leech"
    ]
  },
  "Haze": {
    role: "Carry / DPS",
    core: [
      "Basic Magazine", "Rapid Rounds", "Swift Striker",
      "Intensifying Magazine", "Bullet Lifesteal", "Slowing Bullets",
      "Spirit Shredder", "Titanic Magazine", "Siphon Bullets"
    ]
  },
  "Infernus": {
    role: "Damage over time",
    core: [
      "Extra Spirit", "Mystic Burst", "Mystic Shot",
      "Duration Extender", "Improved Spirit", "Mystic Slow",
      "Escalating Exposure", "Boundless Spirit"
    ]
  },
  "Lady Geist": {
    role: "Mage / Lifesteal",
    core: [
      "Extra Spirit", "Mystic Burst", "Bullet Resist Shredder",
      "Improved Spirit", "Mystic Vulnerability", "Slowing Hex",
      "Surge of Power", "Escalating Exposure", "Boundless Spirit"
    ]
  },
  "McGinnis": {
    role: "Turret / Utility",
    core: [
      "Extra Health", "Extra Regen", "Extra Stamina",
      "Healing Rite", "Battle Vest", "Healbane",
      "Metal Skin", "Leech", "Cheat Death"
    ]
  },
  "Seven": {
    role: "AoE / Lightning",
    core: [
      "Extra Spirit", "Mystic Regeneration", "Compress Cooldown",
      "Duration Extender", "Improved Spirit", "Mystic Slow",
      "Escalating Exposure", "Refresher", "Boundless Spirit"
    ]
  },
  "Vindicta": {
    role: "Sniper",
    core: [
      "Basic Magazine", "High-Velocity Rounds", "Long Range",
      "Rapid Rounds", "Swift Striker", "Slowing Bullets",
      "Titanic Magazine", "Siphon Bullets"
    ]
  },
  "Wraith": {
    role: "Assassin / Carry",
    core: [
      "Basic Magazine", "Rapid Rounds", "Swift Striker",
      "Intensifying Magazine", "Mystic Shot", "Slowing Bullets",
      "Bullet Lifesteal", "Titanic Magazine", "Vampiric Burst"
    ]
  },
  "Dynamo": {
    role: "Support / Tank",
    core: [
      "Extra Health", "Extra Regen", "Sprint Boots",
      "Battle Vest", "Healing Rite", "Reactive Barrier",
      "Unstoppable", "Metal Skin", "Leech"
    ]
  },
  "Yamato": {
    role: "Assassin / Tank",
    core: [
      "Extra Spirit", "Melee Lifesteal", "Spirit Strike",
      "Slowing Hex", "Spirit Lifesteal", "Healbane",
      "Leech", "Unstoppable", "Refresher"
    ]
  }
};

// ============================================================
// ГЛАВНАЯ ФУНКЦИЯ: получить сборку для героя.
// 1. Если есть индивидуальная сборка — берём её.
// 2. Иначе — смотрим роль героя и берём шаблон.
// 3. Если роль не задана — берём Carry (по умолчанию).
// ============================================================
export function getBuildForHero(heroName) {
  if (heroBuilds[heroName]) {
    return heroBuilds[heroName];
  }
  const role = heroRoles[heroName] || "Carry";
  return roleTemplates[role];
}