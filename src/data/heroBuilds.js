// Сборки героев: offense (только усиление урона/способностей) + defense (защита).
// offense — 10 предметов, раскрывающих силу героя (урон, способности, скорострельность, спирит).
// defense — массив групп: { items: [...], vsThreat: '...', label: '...' }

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

// ============ DEFENSE по ролям (только защита) ============
const roleDefense = {
  Tank: [
    { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
  ],
  Carry: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
  ],
  Mage: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
  ],
  Support: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
  ],
  Assassin: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic"], vsThreat: "burst", label: "против бурста" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
  ],
};

// ============ OFFENSE — ТОЛЬКО усиление урона и способностей ============
export const heroBuilds = {
  // --- Танки (мили/спирит/урон) ---
  "Abrams": {
    role: "Tank / Brawler",
    offense: ["Mystic Shot", "Melee Lifesteal", "Bullet Lifesteal", "Spirit Lifesteal",
              "Colossus", "Surge of Power", "Tankbuster", "Escalating Exposure",
              "Leech", "Boundless Spirit"],
  },
  "Bebop": {
    role: "Tank / Initiator",
    offense: ["Rapid Rounds", "Mystic Shot", "Bullet Lifesteal", "Slowing Hex",
              "Surge of Power", "Tankbuster", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Mo & Krill": {
    role: "Tank / Brawler",
    offense: ["Melee Lifesteal", "Spirit Lifesteal", "Mystic Shot", "Slowing Hex",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Shiv": {
    role: "Tank / Assassin",
    offense: ["Spirit Lifesteal", "Slowing Hex", "Melee Lifesteal", "Mystic Shot",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Warden": {
    role: "Tank / Brawler",
    offense: ["Rapid Rounds", "Bullet Lifesteal", "Mystic Shot", "Slowing Hex",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Lash": {
    role: "Tank / Initiator",
    offense: ["Mystic Shot", "Bullet Lifesteal", "Melee Lifesteal", "Slowing Hex",
              "Surge of Power", "Tankbuster", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Victor": {
    role: "Tank / Bruiser",
    offense: ["Rapid Rounds", "Bullet Lifesteal", "Mystic Shot", "Slowing Hex",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },
  "Viscous": {
    role: "Tank / Mobility",
    offense: ["Mystic Shot", "Spirit Lifesteal", "Bullet Lifesteal", "Slowing Hex",
              "Surge of Power", "Tankbuster", "Escalating Exposure", "Leech",
              "Colossus", "Boundless Spirit"],
  },

  // --- Керри (пулевой/гибрид) ---
  "Haze": {
    role: "Carry / DPS",
    offense: ["Basic Magazine", "Rapid Rounds", "Swift Striker", "Active Reload",
              "Bullet Lifesteal", "Bullet Resist Shredder", "Burst Fire",
              "Surge of Power", "Ricochet", "Capacitor"],
  },
  "Vindicta": {
    role: "Sniper",
    offense: ["Basic Magazine", "High-Velocity Rounds", "Long Range", "Rapid Rounds",
              "Swift Striker", "Bullet Lifesteal", "Slowing Bullets", "Titanic Magazine",
              "Siphon Bullets", "Mystic Shot"],
  },
  "Wraith": {
    role: "Assassin / Carry",
    offense: ["Basic Magazine", "Rapid Rounds", "Swift Striker", "Tesla Bullets",
              "Mercurial Magnum", "Burst Fire", "Slowing Bullets", "Ricochet",
              "Siphon Bullets", "Inhibitor"],
  },
  "Grey Talon": {
    role: "Carry / Sniper",
    offense: ["Basic Magazine", "High-Velocity Rounds", "Long Range", "Rapid Rounds",
              "Bullet Lifesteal", "Slowing Bullets", "Spirit Shredder", "Titanic Magazine",
              "Siphon Bullets", "Mystic Shot"],
  },
  "Apollo": {
    role: "Carry / DPS",
    offense: ["Basic Magazine", "Rapid Rounds", "Swift Striker", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Titanic Magazine",
              "Siphon Bullets", "Mystic Shot"],
  },
  "Holliday": {
    role: "Carry / Bounty Hunter",
    offense: ["Basic Magazine", "High-Velocity Rounds", "Long Range", "Rapid Rounds",
              "Bullet Lifesteal", "Slowing Bullets", "Spirit Shredder", "Titanic Magazine",
              "Siphon Bullets", "Mystic Shot"],
  },
  "Mirage": {
    role: "Carry / Mobility",
    offense: ["Basic Magazine", "Rapid Rounds", "Swift Striker", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Titanic Magazine",
              "Siphon Bullets", "Mystic Shot"],
  },
  "Mina": {
    role: "Carry / Assassin",
    offense: ["Basic Magazine", "Rapid Rounds", "Mystic Shot", "Bullet Lifesteal",
              "Slowing Bullets", "Burst Fire", "Spirit Shredder", "Titanic Magazine",
              "Siphon Bullets", "Mystic Burst"],
  },
  "Silver": {
    role: "Carry / Tank",
    offense: ["Basic Magazine", "Rapid Rounds", "Bullet Lifesteal", "Slowing Bullets",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets",
              "Mystic Shot", "Leech"],
  },
  "Graves": {
    role: "Carry / Hybrid",
    offense: ["Basic Magazine", "Rapid Rounds", "Mystic Shot", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Titanic Magazine",
              "Siphon Bullets", "Mystic Burst"],
  },
  "Deadman Danny": {
    role: "Carry / Bruiser",
    offense: ["Basic Magazine", "Rapid Rounds", "Bullet Lifesteal", "Slowing Bullets",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets",
              "Mystic Shot", "Leech"],
  },

  // --- Маги (спирит-урон) ---
  "Infernus": {
    role: "Damage over time",
    offense: ["Extra Spirit", "Mystic Burst", "Mystic Shot", "Duration Extender",
              "Improved Spirit", "Mystic Vulnerability", "Escalating Exposure",
              "Spirit Rend", "Toxic Bullets", "Boundless Spirit"],
  },
  "Lady Geist": {
    role: "Mage / Lifesteal",
    offense: ["Extra Spirit", "Mystic Burst", "Bullet Resist Shredder", "Improved Spirit",
              "Mystic Vulnerability", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Mystic Reverb", "Boundless Spirit"],
  },
  "Seven": {
    role: "AoE / Lightning",
    offense: ["Extra Spirit", "Mystic Burst", "Compress Cooldown", "Duration Extender",
              "Improved Spirit", "Mystic Slow", "Surge of Power", "Escalating Exposure",
              "Refresher", "Boundless Spirit"],
  },
  "Celeste": {
    role: "Mage / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Compress Cooldown", "Improved Spirit",
              "Duration Extender", "Surge of Power", "Escalating Exposure",
              "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Sinclair": {
    role: "Mage / Trickster",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Escalating Exposure",
              "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Solomon": {
    role: "Mage / Bruiser",
    offense: ["Extra Spirit", "Mystic Burst", "Improved Spirit", "Duration Extender",
              "Surge of Power", "Escalating Exposure", "Tankbuster",
              "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Violet": {
    role: "Mage / Mobility",
    offense: ["Extra Spirit", "Mystic Burst", "Spirit Strike", "Duration Extender",
              "Improved Spirit", "Surge of Power", "Escalating Exposure",
              "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },

  // --- Поддержка (спирит/утилити, усиление способностей) ---
  "Dynamo": {
    role: "Support / Tank",
    offense: ["Mystic Burst", "Compress Cooldown", "Duration Extender",
              "Improved Spirit", "Surge of Power", "Mystic Expansion",
              "Superior Cooldown", "Refresher", "Boundless Spirit", "Mystic Reverb"],
  },
  "McGinnis": {
    role: "Turret / Utility",
    offense: ["Mystic Burst", "Compress Cooldown", "Duration Extender",
              "Improved Spirit", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Refresher", "Boundless Spirit", "Mystic Reverb"],
  },
  "Kelvin": {
    role: "Support / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Ivy": {
    role: "Support / Utility",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Baba": {
    role: "Support / Healer",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Nurse Harrow": {
    role: "Support / Healer",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Paige": {
    role: "Support / Bookworm",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Rem": {
    role: "Support / Spirit",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "The Doorman": {
    role: "Support / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow",
              "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },

  // --- Убийцы (спирит/бурст) ---
  "Yamato": {
    role: "Assassin / Tank",
    offense: ["Extra Spirit", "Melee Lifesteal", "Spirit Strike", "Spirit Lifesteal",
              "Slowing Hex", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Refresher", "Boundless Spirit"],
  },
  "Pocket": {
    role: "Assassin / Burst",
    offense: ["Extra Spirit", "Mystic Burst", "Spirit Strike", "Spirit Lifesteal",
              "Duration Extender", "Improved Spirit", "Surge of Power",
              "Escalating Exposure", "Mystic Reverb", "Refresher"],
  },
  "Billy": {
    role: "Assassin / Aggressive",
    offense: ["Extra Spirit", "Spirit Strike", "Spirit Lifesteal", "Melee Lifesteal",
              "Slowing Hex", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Refresher", "Boundless Spirit"],
  },
  "Calico": {
    role: "Assassin / Mobility",
    offense: ["Basic Magazine", "Rapid Rounds", "Spirit Strike", "Swift Striker",
              "Bullet Lifesteal", "Slowing Bullets", "Burst Fire",
              "Spirit Shredder", "Siphon Bullets", "Mystic Shot"],
  },
  "Drifter": {
    role: "Assassin / Ambush",
    offense: ["Extra Spirit", "Spirit Strike", "Melee Lifesteal", "Spirit Lifesteal",
              "Slowing Hex", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Refresher", "Boundless Spirit"],
  },
  "Paradox": {
    role: "Assassin / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Escalating Exposure",
              "Mystic Reverb", "Refresher", "Boundless Spirit"],
  },
  "Rat King": {
    role: "Assassin / Swarm",
    offense: ["Extra Spirit", "Spirit Strike", "Spirit Lifesteal", "Mystic Burst",
              "Slowing Hex", "Surge of Power", "Escalating Exposure",
              "Tankbuster", "Refresher", "Boundless Spirit"],
  },
  "Venator": {
    role: "Assassin / Hunter",
    offense: ["Basic Magazine", "Rapid Rounds", "Mystic Shot", "Swift Striker",
              "Bullet Lifesteal", "Slowing Bullets", "Spirit Shredder",
              "Burst Fire", "Siphon Bullets", "Mystic Burst"],
  },
  "Vyper": {
    role: "Assassin / Mobility",
    offense: ["Basic Magazine", "Rapid Rounds", "Mystic Shot", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Burst Fire",
              "Titanic Magazine", "Siphon Bullets", "Mystic Burst"],
  },
};

// Ролевые шаблоны (для героев без индивидуального offense, но такие остались только теоретически)
export const roleTemplates = {
  Tank: { role: "Tank / Brawler", offense: ["Mystic Shot", "Melee Lifesteal", "Bullet Lifesteal", "Spirit Lifesteal", "Colossus", "Surge of Power", "Tankbuster", "Escalating Exposure", "Leech", "Boundless Spirit"], defense: roleDefense.Tank },
  Carry: { role: "Carry / DPS", offense: ["Basic Magazine", "Rapid Rounds", "Swift Striker", "Bullet Lifesteal", "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Shot"], defense: roleDefense.Carry },
  Mage: { role: "Mage / Spirit", offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown", "Improved Spirit", "Surge of Power", "Escalating Exposure", "Mystic Reverb", "Refresher", "Boundless Spirit"], defense: roleDefense.Mage },
  Support: { role: "Support / Utility", offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown", "Improved Spirit", "Surge of Power", "Mystic Slow", "Escalating Exposure", "Refresher", "Boundless Spirit"], defense: roleDefense.Support },
  Assassin: { role: "Assassin / Burst", offense: ["Extra Spirit", "Spirit Strike", "Spirit Lifesteal", "Mystic Burst", "Slowing Hex", "Surge of Power", "Escalating Exposure", "Tankbuster", "Refresher", "Boundless Spirit"], defense: roleDefense.Assassin },
};

export function getBuildForHero(heroName) {
  const role = heroRoles[heroName] || "Carry";
  const base = roleTemplates[role];
  const override = heroBuilds[heroName] || {};
  return {
    role: override.role || base.role,
    offense: override.offense || base.offense,
    defense: override.defense || base.defense,
  };
}