// Правила: против какого героя какие предметы брать.
// Ключ — имя героя, значение — массив названий предметов.
// Ты можешь дополнять и править этот объект по мере выхода патчей.

export const heroCounters = {
  // Примеры для популярных героев:
  "Abrams": ["Healbane", "Debuff Reducer", "Spirit Resilience"],
  "Bebop": ["Reactive Barrier", "Debuff Reducer", "Dispel Magic"],
  "Dynamo": ["Reactive Barrier", "Unstoppable", "Debuff Reducer"],
  "Grey Talon": ["Metal Skin", "Bullet Resilience"],
  "Haze": ["Metal Skin", "Return Fire", "Bullet Resilience"],
  "Infernus": ["Healbane", "Debuff Reducer", "Spirit Resilience"],
  "Ivy": ["Healbane", "Silence Wave"],
  "Kelvin": ["Healbane", "Debuff Reducer", "Unstoppable"],
  "Lady Geist": ["Healbane", "Silence Wave", "Cursed Relic"],
  "Lash": ["Slowing Hex", "Reactive Barrier", "Unstoppable"],
  "McGinnis": ["Metal Skin", "Bullet Resilience", "Reactive Barrier"],
  "Mo & Krill": ["Healbane", "Debuff Reducer", "Unstoppable"],
  "Paradox": ["Debuff Reducer", "Dispel Magic", "Unstoppable"],
  "Pocket": ["Silence Wave", "Reactive Barrier", "Dispel Magic"],
  "Seven": ["Metal Skin", "Bullet Resilience", "Debuff Reducer"],
  "Shiv": ["Healbane", "Slowing Hex", "Debuff Reducer"],
  "Vindicta": ["Metal Skin", "Knockdown"],
  "Viscous": ["Slowing Hex", "Silence Wave", "Debuff Reducer"],
  "Wraith": ["Metal Skin", "Return Fire", "Debuff Reducer"],
  "Yamato": ["Healbane", "Debuff Reducer", "Silence Wave"],
  "Warden": ["Debuff Reducer", "Unstoppable", "Dispel Magic"],
  "Mirage": ["Silence Wave", "Debuff Reducer"],
  "Holliday": ["Slowing Hex", "Reactive Barrier"],
  "Calico": ["Metal Skin", "Slowing Hex"],
  "Sinclair": ["Silence Wave", "Knockdown"],
  "Vyper": ["Slowing Hex", "Metal Skin"],
  "Trapper": ["Reactive Barrier", "Debuff Reducer"],
  // ... добавь остальных героев по мере необходимости
};

// Общие правила против типов урона / угроз (можно расширять).
export const generalRules = {
  "много контролей": ["Unstoppable", "Debuff Reducer", "Reactive Barrier"],
  "много лечения": ["Healbane", "Decay", "Inhibitor"],
  "много пулевого урона": ["Metal Skin", "Bullet Resilience", "Return Fire"],
  "много спиритического урона": ["Spirit Resilience", "Spirit Shielding", "Witchmail"],
};