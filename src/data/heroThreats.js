// Какие угрозы несёт каждый герой.
// Используется для подбора ситуативных предметов в сборке.
//
// Категории:
//   heal     — лечение себя/союзников
//   spirit   — спиритический урон
//   bullet   — пулевой урон
//   control  — контроль (станы, замедления, обездвиживание)
//   tank     — много здоровья / брони
//   burst    — взрывной урон (быстро убивает)
//   mobility — высокая мобильность (трудно попасть)

export const heroThreats = {
  "Abrams": ["heal", "tank", "control"],
  "Apollo": ["bullet", "mobility"],
  "Baba": ["heal", "spirit"],
  "Bebop": ["control", "burst"],
  "Billy": ["burst", "mobility"],
  "Calico": ["burst", "mobility"],
  "Celeste": ["spirit", "control"],
  "Deadman Danny": ["tank", "control"],
  "Drifter": ["burst", "mobility"],
  "Dynamo": ["control", "burst"],
  "Graves": ["spirit", "heal"],
  "Grey Talon": ["bullet", "burst"],
  "Haze": ["bullet", "mobility"],
  "Holliday": ["bullet", "mobility"],
  "Infernus": ["spirit", "heal"],
  "Ivy": ["heal", "mobility"],
  "Kelvin": ["heal", "control"],
  "Lady Geist": ["heal", "spirit"],
  "Lash": ["burst", "mobility"],
  "McGinnis": ["tank", "bullet"],
  "Mina": ["burst", "mobility"],
  "Mirage": ["bullet", "mobility"],
  "Mo & Krill": ["heal", "tank", "control"],
  "Nurse Harrow": ["heal", "spirit"],
  "Paige": ["heal", "control"],
  "Paradox": ["control", "burst"],
  "Pocket": ["burst", "mobility"],
  "Rat King": ["burst", "mobility"],
  "Rem": ["heal", "spirit"],
  "Seven": ["spirit", "burst"],
  "Shiv": ["heal", "tank", "mobility"],
  "Silver": ["bullet", "tank"],
  "Sinclair": ["spirit", "control"],
  "Solomon": ["spirit", "control"],
  "The Doorman": ["control", "spirit"],
  "Venator": ["burst", "mobility"],
  "Victor": ["tank", "control"],
  "Vindicta": ["bullet", "burst"],
  "Violet": ["spirit", "mobility"],
  "Viscous": ["tank", "mobility"],
  "Vyper": ["bullet", "mobility", "burst"],
  "Warden": ["tank", "control"],
  "Wraith": ["bullet", "burst"],
  "Yamato": ["burst", "heal", "mobility"],
};