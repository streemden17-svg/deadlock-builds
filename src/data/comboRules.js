// Комбинационные правила: если у врагов есть определённое сочетание угроз,
// рекомендуем специфические предметы с высоким приоритетом.
//
// threats — массив угроз, которые ДОЛЖНЫ ВСЕ присутствовать у врагов
// items — предметы в порядке приоритета (берётся первый подходящий)
// overrides — какие угрозы это правило «закрывает» (чтобы не дублировать в flex)
// priority — чем выше, тем выше в списке (5 = топ)

export const comboRules = [
  // Лечение + танки → Decay (антилечение + %HP)
  {
    threats: ['heal', 'tank'],
    items: ['Decay'],
    overrides: ['heal'],
    label: 'лечение + танки',
    priority: 5,
  },
  // Лечение + бурст → Inhibitor (антилечение + антихил при получении урона)
  {
    threats: ['heal', 'burst'],
    items: ['Inhibitor'],
    overrides: ['heal'],
    label: 'лечение + бурст',
    priority: 5,
  },
  // Лечение + спирит → Healbane (простое антилечение, дешевле)
  {
    threats: ['heal', 'spirit'],
    items: ['Healbane'],
    overrides: ['heal'],
    label: 'лечение + спирит',
    priority: 4,
  },
  // Контроль + мобильность → Unstoppable (иммунитет к контролю + скорость)
  {
    threats: ['control', 'mobility'],
    items: ['Unstoppable'],
    overrides: ['control'],
    label: 'контроль + мобильные',
    priority: 5,
  },
  // Контроль + бурст → Unstoppable (не дать убить в стане)
  {
    threats: ['control', 'burst'],
    items: ['Unstoppable'],
    overrides: ['control'],
    label: 'контроль + бурст',
    priority: 4,
  },
  // Спирит + контроль → Spirit Resilience (защита от спирита и дебаффов)
  {
    threats: ['spirit', 'control'],
    items: ['Spirit Resilience'],
    overrides: ['spirit'],
    label: 'спирит + контроль',
    priority: 5,
  },
  // Спирит + бурст → Spirit Resilience (защита от магов-убийц)
  {
    threats: ['spirit', 'burst'],
    items: ['Spirit Resilience'],
    overrides: ['spirit'],
    label: 'спирит + бурст',
    priority: 4,
  },
  // Стрелки + мобильность → Metal Skin (не дать застрелить на бегу)
  {
    threats: ['bullet', 'mobility'],
    items: ['Metal Skin'],
    overrides: ['bullet'],
    label: 'стрелки + мобильные',
    priority: 5,
  },
  // Стрелки + танки → Tankbuster (пробивать бронированных стрелков)
  {
    threats: ['bullet', 'tank'],
    items: ['Tankbuster'],
    overrides: ['tank'],
    label: 'танки + стрелки',
    priority: 4,
  },
  // Танки + спирит → Escalating Exposure (усиление спирита против танков)
  {
    threats: ['tank', 'spirit'],
    items: ['Escalating Exposure'],
    overrides: ['tank'],
    label: 'танки + спирит',
    priority: 4,
  },
  // Лечение + мобильность → Slowing Bullets (не дать убежать лекарям)
  {
    threats: ['heal', 'mobility'],
    items: ['Slowing Bullets'],
    overrides: ['mobility'],
    label: 'лечение + мобильные',
    priority: 4,
  },
];