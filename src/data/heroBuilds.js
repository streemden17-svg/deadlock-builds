// Сборки героев: offense (усиление урона/способностей) + defense (защита).
// offense — 10 предметов, раскрывающих силу героя.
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

// ============ DEFENSE по ролям (расширенный) ============
const roleDefense = {
  Tank: [
    { items: ["Healbane", "Decay"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic", "Debuff Reducer"], vsThreat: "burst", label: "против бурста" },
    { items: ["Return Fire"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
    { items: ["Fortitude"], vsThreat: "any", label: "универсально" },
  ],
  Carry: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable", "Reactive Barrier"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic", "Debuff Reducer"], vsThreat: "burst", label: "против бурста" },
    { items: ["Return Fire"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
    { items: ["Fortitude"], vsThreat: "any", label: "универсально" },
  ],
  Mage: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic", "Debuff Reducer"], vsThreat: "burst", label: "против бурста" },
    { items: ["Return Fire"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
    { items: ["Fortitude"], vsThreat: "any", label: "универсально" },
  ],
  Support: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Reactive Barrier", "Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic", "Debuff Reducer"], vsThreat: "burst", label: "против бурста" },
    { items: ["Return Fire"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
    { items: ["Fortitude"], vsThreat: "any", label: "универсально" },
  ],
  Assassin: [
    { items: ["Healbane"], vsThreat: "heal", label: "против лечения" },
    { items: ["Spirit Resilience"], vsThreat: "spirit", label: "против спирита" },
    { items: ["Bullet Resilience", "Metal Skin"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Unstoppable"], vsThreat: "control", label: "против контроля" },
    { items: ["Dispel Magic", "Debuff Reducer"], vsThreat: "burst", label: "против бурста" },
    { items: ["Return Fire"], vsThreat: "bullet", label: "против стрелков" },
    { items: ["Extra Health"], vsThreat: "any", label: "универсально" },
    { items: ["Extra Regen"], vsThreat: "any", label: "универсально" },
    { items: ["Leech"], vsThreat: "any", label: "универсально" },
    { items: ["Plated Armor"], vsThreat: "any", label: "универсально" },
    { items: ["Healing Booster"], vsThreat: "any", label: "универсально" },
    { items: ["Fortitude"], vsThreat: "any", label: "универсально" },
  ],
};

// ============ OFFENSE — обновлено по гайдам 2026 ============
export const heroBuilds = {
  "Abrams": {
    role: "Tank / Brawler",
    offense: ["Melee Lifesteal", "Mystic Burst", "Bullet Lifesteal", "Spirit Lifesteal",
              "Mystic Shot", "Escalating Exposure", "Surge of Power", "Tankbuster", "Leech", "Colossus"],
  },
  "Bebop": {
    role: "Tank / Initiator",
    offense: ["Rapid Rounds", "Mystic Burst", "Bullet Lifesteal", "Slowing Hex",
              "Surge of Power", "Escalating Exposure", "Tankbuster", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Mo & Krill": {
    role: "Tank / Brawler",
    offense: ["Melee Lifesteal", "Spirit Lifesteal", "Mystic Burst", "Slowing Hex",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Shiv": {
    role: "Tank / Assassin",
    offense: ["Spirit Lifesteal", "Slowing Hex", "Melee Lifesteal", "Mystic Burst",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Warden": {
    role: "Tank / Brawler",
    offense: ["High-Velocity Rounds", "Quicksilver Reload", "Titanic Magazine", "Bullet Lifesteal",
              "Slowing Hex", "Surge of Power", "Tankbuster", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Lash": {
    role: "Tank / Initiator",
    offense: ["Mystic Burst", "Extra Charge", "Bullet Lifesteal", "Slowing Hex",
              "Tankbuster", "Surge of Power", "Escalating Exposure", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Victor": {
    role: "Tank / Bruiser",
    offense: ["Extra Spirit", "Improved Spirit", "Spirit Lifesteal", "Mystic Vulnerability",
              "Tankbuster", "Infuser", "Escalating Exposure", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Viscous": {
    role: "Tank / Mobility",
    offense: ["Mystic Burst", "Spirit Lifesteal", "Bullet Lifesteal", "Slowing Hex",
              "Surge of Power", "Tankbuster", "Escalating Exposure", "Leech", "Colossus", "Boundless Spirit"],
  },
  "Haze": {
    role: "Carry / DPS",
    offense: ["Rapid Rounds", "Swift Striker", "Active Reload", "Extended Magazine",
              "Bullet Lifesteal", "Bullet Resist Shredder", "Burst Fire", "Surge of Power", "Ricochet", "Capacitor"],
  },
  "Vindicta": {
    role: "Sniper",
    offense: ["High-Velocity Rounds", "Long Range", "Rapid Rounds", "Swift Striker",
              "Burst Fire", "Spellslinger", "Bullet Lifesteal", "Slowing Bullets", "Siphon Bullets", "Mystic Shot"],
  },
  "Wraith": {
    role: "Assassin / Carry",
    offense: ["Quicksilver Reload", "Rapid Rounds", "Tesla Bullets", "Swift Striker",
              "Mercurial Magnum", "Surge of Power", "Ricochet", "Spirit Lifesteal", "Capacitor", "Inhibitor"],
  },
  "Grey Talon": {
    role: "Carry / Sniper",
    offense: ["High-Velocity Rounds", "Long Range", "Rapid Rounds", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Titanic Magazine", "Siphon Bullets", "Mystic Shot", "Burst Fire"],
  },
  "Apollo": {
    role: "Carry / DPS",
    offense: ["Rapid Rounds", "Swift Striker", "Bullet Lifesteal", "Slowing Bullets",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Shot", "Capacitor"],
  },
  "Holliday": {
    role: "Carry / Bounty Hunter",
    offense: ["High-Velocity Rounds", "Long Range", "Rapid Rounds", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Titanic Magazine", "Siphon Bullets", "Mystic Shot", "Burst Fire"],
  },
  "Mirage": {
    role: "Carry / Mobility",
    offense: ["Rapid Rounds", "Swift Striker", "Bullet Lifesteal", "Slowing Bullets",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Shot", "Capacitor"],
  },
  "Mina": {
    role: "Carry / Assassin",
    offense: ["Extra Spirit", "Mystic Burst", "Improved Spirit", "Quicksilver Reload",
              "Tankbuster", "Spirit Burn", "Boundless Spirit", "Superior Cooldown", "Compress Cooldown", "Mystic Shot"],
  },
  "Silver": {
    role: "Carry / Tank",
    offense: ["Close Quarters", "Melee Lifesteal", "Stalker", "Express Shot",
              "Slowing Bullets", "Lifestrike", "Point Blank", "Hunter's Aura", "Weighted Shots", "Trophy Collector"],
  },
  "Graves": {
    role: "Carry / Hybrid",
    offense: ["Restorative Shot", "Extra Spirit", "Mystic Shot", "Tesla Bullets",
              "Enchanter's Emblem", "Improved Spirit", "Torment Pulse", "Toxic Bullets", "Mystic Vulnerability", "Capacitor"],
  },
  "Deadman Danny": {
    role: "Carry / Bruiser",
    offense: ["Improved Spirit", "High-Velocity Rounds", "Tankbuster", "Bullet Lifesteal",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Shot", "Leech"],
  },
  "Infernus": {
    role: "Damage over time",
    offense: ["Extended Magazine", "Extra Spirit", "Rapid Rounds", "Improved Spirit",
              "Spirit Lifesteal", "Titanic Magazine", "Superior Duration", "Toxic Bullets", "Spirit Rend", "Escalating Exposure"],
  },
  "Lady Geist": {
    role: "Mage / Lifesteal",
    offense: ["Bullet Lifesteal", "Improved Spirit", "Mystic Burst", "Bullet Resist Shredder",
              "Ballistic Enchantment", "Mystic Expansion", "Spirit Lifesteal", "Greater Expansion", "Refresher", "Boundless Spirit"],
  },
  "Seven": {
    role: "AoE / Lightning",
    offense: ["Monster Rounds", "Extra Spirit", "Mystic Expansion", "Extra Charge",
              "Mystic Vulnerability", "Spirit Lifesteal", "Improved Spirit", "Superior Duration", "Escalating Exposure", "Boundless Spirit"],
  },
  "Celeste": {
    role: "Mage / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Compress Cooldown", "Improved Spirit",
              "Duration Extender", "Surge of Power", "Escalating Exposure", "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Sinclair": {
    role: "Mage / Trickster",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Escalating Exposure", "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Solomon": {
    role: "Mage / Bruiser",
    offense: ["Extra Spirit", "Mystic Burst", "Improved Spirit", "Duration Extender",
              "Surge of Power", "Escalating Exposure", "Tankbuster", "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Violet": {
    role: "Mage / Mobility",
    offense: ["Extra Spirit", "Mystic Burst", "Spirit Strike", "Duration Extender",
              "Improved Spirit", "Surge of Power", "Escalating Exposure", "Mystic Reverb", "Boundless Spirit", "Mystic Vulnerability"],
  },
  "Dynamo": {
    role: "Support / Tank",
    offense: ["Mystic Burst", "Extra Spirit", "Mystic Expansion", "Compress Cooldown",
              "Duration Extender", "Improved Spirit", "Boundless Spirit", "Escalating Exposure", "Refresher", "Superior Cooldown"],
  },
  "McGinnis": {
    role: "Turret / Utility",
    offense: ["Mystic Burst", "Compress Cooldown", "Duration Extender", "Improved Spirit",
              "Surge of Power", "Escalating Exposure", "Tankbuster", "Refresher", "Boundless Spirit", "Mystic Reverb"],
  },
  "Kelvin": {
    role: "Support / Control",
    offense: ["Extra Charge", "Extra Spirit", "Improved Spirit", "Mystic Burst",
              "Duration Extender", "Compress Cooldown", "Surge of Power", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Ivy": {
    role: "Support / Utility",
    offense: ["Titanic Magazine", "Extended Magazine", "Tesla Bullets", "Extra Spirit",
              "Mystic Burst", "Duration Extender", "Compress Cooldown", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Baba": {
    role: "Support / Healer",
    offense: ["Extra Charge", "Mystic Regeneration", "Spirit Strike", "Extra Spirit",
              "Mystic Burst", "Improved Spirit", "Duration Extender", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Nurse Harrow": {
    role: "Support / Healer",
    offense: ["Restorative Shot", "Extended Magazine", "Titanic Magazine", "Extra Spirit",
              "Extra Charge", "Improved Spirit", "Duration Extender", "Ricochet", "Boundless Spirit", "Superior Duration"],
  },
  "Paige": {
    role: "Support / Bookworm",
    offense: ["High-Velocity Rounds", "Extra Charge", "Extra Spirit", "Mystic Expansion",
              "Improved Spirit", "Compress Cooldown", "Rapid Recharge", "Greater Expansion", "Superior Cooldown", "Superior Duration"],
  },
  "Rem": {
    role: "Support / Spirit",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "The Doorman": {
    role: "Support / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Mystic Slow", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Yamato": {
    role: "Assassin / Tank",
    offense: ["Melee Lifesteal", "Mystic Shot", "Cold Front", "Healbane",
              "Torment Pulse", "Arctic Blast", "Surge of Power", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Pocket": {
    role: "Assassin / Burst",
    offense: ["Mystic Burst", "Spirit Strike", "Mystic Expansion", "Superior Duration",
              "Swift Striker", "Duration Extender", "Improved Spirit", "Escalating Exposure", "Mystic Reverb", "Refresher"],
  },
  "Billy": {
    role: "Assassin / Aggressive",
    offense: ["Melee Lifesteal", "Spirit Strike", "Extra Spirit", "Spirit Lifesteal",
              "Slowing Hex", "Surge of Power", "Escalating Exposure", "Tankbuster", "Refresher", "Boundless Spirit"],
  },
  "Calico": {
    role: "Assassin / Mobility",
    offense: ["Rapid Rounds", "Swift Striker", "Spirit Strike", "Bullet Lifesteal",
              "Slowing Bullets", "Burst Fire", "Spirit Shredder", "Siphon Bullets", "Mystic Shot", "Capacitor"],
  },
  "Drifter": {
    role: "Assassin / Ambush",
    offense: ["Close Quarters", "Stalker", "Melee Lifesteal", "Spirit Snatch",
              "Rapid Rounds", "Spirit Lifesteal", "Surge of Power", "Escalating Exposure", "Refresher", "Boundless Spirit"],
  },
  "Paradox": {
    role: "Assassin / Control",
    offense: ["Extra Spirit", "Mystic Burst", "Duration Extender", "Compress Cooldown",
              "Improved Spirit", "Surge of Power", "Escalating Exposure", "Mystic Reverb", "Refresher", "Boundless Spirit"],
  },
  "Rat King": {
    role: "Assassin / Swarm",
    offense: ["Extra Health", "Fortitude", "Opening Rounds", "Spirit Strike",
              "Spirit Lifesteal", "Mystic Burst", "Surge of Power", "Escalating Exposure", "Tankbuster", "Boundless Spirit"],
  },
  "Venator": {
    role: "Assassin / Hunter",
    offense: ["Rapid Rounds", "Mystic Shot", "Swift Striker", "Bullet Lifesteal",
              "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Siphon Bullets", "Mystic Burst", "Capacitor"],
  },
  "Vyper": {
    role: "Assassin / Mobility",
    offense: ["Rapid Rounds", "Mystic Shot", "Bullet Lifesteal", "Slowing Bullets",
              "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Burst", "Capacitor"],
  },
};

// Ролевые шаблоны
export const roleTemplates = {
  Tank: { role: "Tank / Brawler", offense: ["Melee Lifesteal", "Mystic Burst", "Bullet Lifesteal", "Spirit Lifesteal", "Mystic Shot", "Escalating Exposure", "Surge of Power", "Tankbuster", "Leech", "Colossus"], defense: roleDefense.Tank },
  Carry: { role: "Carry / DPS", offense: ["Rapid Rounds", "Swift Striker", "Active Reload", "Bullet Lifesteal", "Slowing Bullets", "Spirit Shredder", "Burst Fire", "Titanic Magazine", "Siphon Bullets", "Mystic Shot"], defense: roleDefense.Carry },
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