// Правила: против какого героя какие предметы брать.
// Основано на гайде ProdigyGamers (декабрь 2026).
// Названия предметов приведены к тем, что используются в проекте.

export const heroCounters = {
  "Abrams": ["Healbane", "Toxic Bullets", "Decay", "Spirit Burn", "Reactive Barrier", "Dispel Magic", "Cursed Relic"],
  "Apollo": ["Slowing Hex", "Counterspell", "Ethereal Shift", "Cursed Relic", "Silencer"],
  "Baba": ["Healbane", "Toxic Bullets", "Spirit Resilience", "Spellbreaker", "Spirit Burn", "Cursed Relic"],
  "Bebop": ["Reactive Barrier", "Spirit Resilience", "Dispel Magic", "Counterspell", "Knockdown", "Cursed Relic"],
  "Billy": ["Healbane", "Toxic Bullets", "Spirit Burn", "Counterspell", "Disarming Hex", "Vortex Web", "Cursed Relic"],
  "Calico": ["Slowing Hex", "Spirit Resilience", "Silence Wave", "Spellbreaker", "Cursed Relic", "Silencer"],
  "Celeste": ["Knockdown", "Counterspell", "Spellbreaker", "Vortex Web", "Silencer"],
  "Deadman Danny": ["Slowing Hex", "Spirit Resilience", "Dispel Magic", "Cursed Relic", "Silencer"], // данные ограничены
  "Drifter": ["Bullet Resilience", "Healbane", "Metal Skin", "Disarming Hex", "Plated Armor", "Cursed Relic"],
  "Dynamo": ["Knockdown", "Cursed Relic", "Counterspell", "Ethereal Shift", "Unstoppable"],
  "Graves": ["Spirit Shielding", "Spirit Resilience", "Healbane", "Slowing Hex", "Spellbreaker", "Cursed Relic"],
  "Grey Talon": ["Spirit Resilience", "Knockdown", "Counterspell", "Ethereal Shift", "Spellbreaker"],
  "Haze": ["Bullet Resilience", "Metal Skin", "Return Fire", "Disarming Hex", "Knockdown", "Cursed Relic", "Plated Armor"],
  "Holliday": ["Dispel Magic", "Reactive Barrier", "Counterspell", "Spirit Resilience", "Unstoppable"],
  "Infernus": ["Dispel Magic", "Healbane", "Toxic Bullets", "Spirit Resilience", "Inhibitor", "Plated Armor"],
  "Ivy": ["Healbane", "Toxic Bullets", "Knockdown", "Counterspell", "Silence Wave"],
  "Kelvin": ["Slowing Hex", "Knockdown", "Healbane", "Spirit Resilience", "Cursed Relic"],
  "Lady Geist": ["Spirit Resilience", "Healbane", "Toxic Bullets", "Silence Wave", "Counterspell", "Spellbreaker", "Cursed Relic"],
  "Lash": ["Slowing Hex", "Knockdown", "Counterspell", "Ethereal Shift", "Spirit Resilience", "Unstoppable"],
  "McGinnis": ["Monster Rounds", "Spirit Resilience", "Bullet Resilience", "Knockdown", "Cursed Relic"],
  "Mina": ["Slowing Hex", "Spirit Resilience", "Silence Wave", "Knockdown", "Spellbreaker", "Cursed Relic"],
  "Mirage": ["Dispel Magic", "Bullet Resilience", "Knockdown", "Cursed Relic", "Plated Armor"],
  "Mo & Krill": ["Healbane", "Toxic Bullets", "Decay", "Reactive Barrier", "Knockdown", "Cursed Relic", "Unstoppable"],
  "Nurse Harrow": ["Healbane", "Toxic Bullets", "Decay", "Silence Wave", "Spirit Burn", "Cursed Relic"],
  "Paige": ["Healbane", "Toxic Bullets", "Dispel Magic", "Spirit Burn", "Cursed Relic"],
  "Paradox": ["Dispel Magic", "Counterspell", "Ethereal Shift", "Bullet Resilience", "Unstoppable"],
  "Pocket": ["Slowing Hex", "Dispel Magic", "Spirit Resilience", "Silence Wave", "Cursed Relic"],
  "Rat King": ["Spirit Resilience", "Healbane", "Slowing Hex", "Spirit Burn", "Vortex Web"],
  "Rem": ["Healbane", "Toxic Bullets", "Silence Wave", "Cursed Relic", "Silencer"],
  "Seven": ["Knockdown", "Cursed Relic", "Spirit Resilience", "Spellbreaker", "Inhibitor"],
  "Shiv": ["Healbane", "Toxic Bullets", "Decay", "Dispel Magic", "Slowing Hex", "Spirit Burn", "Cursed Relic"],
  "Silver": ["Slowing Hex", "Bullet Resilience", "Disarming Hex", "Metal Skin", "Plated Armor", "Cursed Relic"],
  "Sinclair": ["Spirit Resilience", "Dispel Magic", "Counterspell", "Spellbreaker", "Cursed Relic"],
  "Solomon": ["Slowing Hex", "Spirit Resilience", "Dispel Magic", "Counterspell", "Cursed Relic"],
  "The Doorman": ["Counterspell", "Ethereal Shift", "Spellbreaker", "Silencer"],
  "Venator": ["Bullet Resilience", "Disarming Hex", "Metal Skin", "Slowing Hex", "Plated Armor", "Cursed Relic"],
  "Victor": ["Spirit Resilience", "Healbane", "Toxic Bullets", "Spirit Burn", "Spellbreaker", "Cursed Relic"],
  "Vindicta": ["Knockdown", "Bullet Resilience", "Spirit Resilience", "Counterspell", "Ethereal Shift", "Plated Armor"],
  "Violet": ["Slowing Hex", "Spirit Resilience", "Counterspell", "Cursed Relic"],
  "Viscous": ["Healbane", "Toxic Bullets", "Spirit Resilience", "Slowing Hex", "Cursed Relic"],
  "Vyper": ["Bullet Resilience", "Rusted Barrel", "Suppressor", "Disarming Hex", "Metal Skin", "Slowing Hex", "Plated Armor"],
  "Warden": ["Slowing Hex", "Dispel Magic", "Spirit Resilience", "Bullet Resilience", "Knockdown", "Cursed Relic"],
  "Wraith": ["Bullet Resilience", "Metal Skin", "Disarming Hex", "Counterspell", "Ethereal Shift", "Plated Armor"],
  "Yamato": ["Healbane", "Toxic Bullets", "Spirit Resilience", "Silence Wave", "Disarming Hex", "Cursed Relic"],
};

// Общие правила против типов угроз (можно расширять).
export const generalRules = {
  "много контролей": ["Unstoppable", "Debuff Reducer", "Reactive Barrier"],
  "много лечения": ["Healbane", "Decay", "Inhibitor"],
  "много пулевого урона": ["Metal Skin", "Bullet Resilience", "Return Fire"],
  "много спиритического урона": ["Spirit Resilience", "Spirit Shielding", "Witchmail"],
};