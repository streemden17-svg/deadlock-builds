import { useState, useEffect } from 'react';
import { heroes } from './data/heroes';
import { items } from './data/items';
import { heroCounters } from './data/counterRules';
import { getBuildForHero, heroRoles } from './data/heroBuilds';
import { heroThreats } from './data/heroThreats';
import { utilityItems } from './data/utilityItems';
import { heroImages } from './data/heroImages';
import { itemDescriptions } from './data/itemDescriptions';
import { itemNames } from './data/itemNames';
import { itemImages } from './data/itemImages';
import { heroNames } from './data/heroNames';
import './App.css';

const roleColors = {
  Tank: '#4a90d9', Carry: '#e05c5c', Mage: '#9b59b6',
  Support: '#2ecc71', Assassin: '#ff8c3c',
};

const roleNames = {
  Tank: 'Танк', Carry: 'Керри', Mage: 'Маг',
  Support: 'Поддержка', Assassin: 'Убийца',
};

const roleNamesPlural = {
  All: 'Все', Tank: 'Танки', Carry: 'Керри', Mage: 'Маги',
  Support: 'Поддержка', Assassin: 'Убийцы',
};

const categoryColors = {
  Weapon: '#ff9e3c', Vitality: '#8ee0a0', Spirit: '#c9a0ff',
};

function AnimatedBackground({ step }) {
  return (
    <div className="animated-background" aria-hidden="true">
      <div className={`bg-layer bg-step-1 ${step === 1 ? 'active' : ''}`} />
      <div className={`bg-layer bg-step-2 ${step === 2 ? 'active' : ''}`} />
      <div className={`bg-layer bg-step-3 ${step === 3 ? 'active' : ''}`} />
    </div>
  );
}

function Snowfall() {
  const [flakes] = useState(() =>
    Array.from({ length: 40 }).map((_, i) => ({
      id: i, left: Math.random() * 100,
      delay: Math.random() * 8, duration: 8 + Math.random() * 10,
      size: 0.6 + Math.random() * 0.9, opacity: 0.4 + Math.random() * 0.5,
    }))
  );
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f) => (
        <span key={f.id} className="snowflake"
          style={{
            left: `${f.left}%`, animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`, fontSize: `${f.size}em`,
            opacity: f.opacity,
          }}>❅</span>
      ))}
    </div>
  );
}

function Garland() {
  const colors = ['#ff4d4d', '#ffae3c', '#ffe14d', '#4dff7a', '#4d9dff', '#c94dff'];
  const count = 26;
  const HEIGHT = 48;
  const bulbs = Array.from({ length: count }).map((_, i) => {
    const t = i / (count - 1);
    const x = 4 + t * 92;
    const y = HEIGHT / 2 + Math.sin(t * Math.PI * 3) * (HEIGHT / 2 - 8);
    return { x, y, color: colors[i % colors.length], delay: (i % 6) * 0.25 };
  });
  const wirePoints = bulbs.map((b) => `${b.x},${b.y}`).join(' ');
  return (
    <div className="garland" aria-hidden="true">
      <svg className="garland-wire" viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none">
        <polyline points={wirePoints} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b, i) => (
        <span key={i} className="garland-bulb" style={{
          left: `${b.x}%`, top: `${b.y}px`,
          backgroundColor: b.color, color: b.color,
          animationDelay: `${b.delay}s`,
        }} />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Deadlock Builds — сделан фанатом для фанатов ·{' '}
        <a href="https://github.com/streemden17-svg/deadlock-builds" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </footer>
  );
}

function VersusHeader({ myHero, enemies }) {
  const myRole = heroRoles[myHero];
  const myColor = myRole ? roleColors[myRole] : '#ffae3c';
  const myName = heroNames[myHero] || myHero;
  const myImage = heroImages[myHero];
  return (
    <div className="versus">
      <div className="versus-my-hero">
        <div className="versus-hero-img-wrap" style={{ '--hero-color': myColor }}>
          {myImage && <img src={myImage} alt={myHero} className="versus-hero-img" />}
        </div>
        <div className="versus-hero-name" style={{ color: myColor }}>{myName}</div>
      </div>
      <div className="versus-vs">VS</div>
      <div className="versus-enemies">
        {enemies.map((enemy) => {
          const img = heroImages[enemy];
          return (
            <div key={enemy} className="versus-enemy">
              {img && <img src={img} alt={enemy} className="versus-enemy-img" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeroCard({ name, isSelected, disabled, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);
  const image = heroImages[name];
  const showImg = image && !imgFailed;
  const russianName = heroNames[name] || name;
  const role = heroRoles[name];
  const roleColor = role ? roleColors[role] : '#6b6b7a';
  const roleRu = role ? roleNames[role] : '';
  return (
    <button
      className={`hero-card ${isSelected ? 'selected-card' : ''} ${disabled ? 'disabled-card' : ''}`}
      onClick={onClick} disabled={disabled} style={{ '--role-color': roleColor }}
    >
      <div className="hero-card-img-wrap">
        {showImg ? (
          <img src={image} alt={name} className="hero-card-img" onError={() => setImgFailed(true)} loading="lazy" />
        ) : (
          <div className="hero-card-fallback">{name.charAt(0)}</div>
        )}
        {role && (
          <span className="role-badge">
            <span className="role-badge-ru">{roleRu}</span>
            <span className="role-badge-en">{role}</span>
          </span>
        )}
      </div>
      <div className="hero-card-names">
        <span className="hero-card-name-ru">{russianName}</span>
        <span className="hero-card-name-en">{name}</span>
      </div>
    </button>
  );
}

function EnemySlot({ heroName }) {
  const [imgFailed, setImgFailed] = useState(false);
  const image = heroImages[heroName];
  const showImg = image && !imgFailed;
  return (
    <>
      {showImg ? (
        <img src={image} alt={heroName} className="enemy-slot-img" onError={() => setImgFailed(true)} />
      ) : (
        <div className="enemy-slot-fallback">{heroName.charAt(0)}</div>
      )}
      <span className="enemy-slot-name">{heroName}</span>
    </>
  );
}

function BuildItem({ name, item, counters, reason }) {
  if (!item) return null;
  const image = itemImages[name];
  const russianName = itemNames[name];
  const desc = itemDescriptions[name];
  const [imgFailed, setImgFailed] = useState(false);
  const color = categoryColors[item.category] || '#e8e8ef';

  return (
    <div className="build-card" style={{ '--category-color': color }}>
      <div className="build-card-cost">{item.cost}</div>
      <div className="build-card-img-wrap">
        {image && !imgFailed ? (
          <img src={image} alt={name} className="build-card-img" onError={() => setImgFailed(true)} loading="lazy" />
        ) : (
          <div className="build-card-fallback">{name.charAt(0)}</div>
        )}
      </div>
      <div className="build-card-name">{russianName || name}</div>
      
      
      {counters && counters.length > 0 && (
        <div className="build-card-counters">
          {counters.map((h) => (
            <img key={h} src={heroImages[h]} alt={h} className="build-card-counter-img"
              onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          ))}
        </div>
      )}
      {desc && (
        <div className="build-card-tooltip">
          <div className="build-card-tooltip-name">{russianName || name}</div>
          <div className="build-card-tooltip-desc">{desc}</div>
          {counters && counters.length > 0 && (
            <div className="build-card-tooltip-counters">Контрит: {counters.join(', ')}</div>
          )}
        </div>
      )}
    </div>
  );
}

function App() {
  const [myHero, setMyHero] = useState(() => {
    try { return localStorage.getItem('dl_myHero') || null; } catch { return null; }
  });
  const [enemies, setEnemies] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dl_enemies') || '[]'); } catch { return []; }
  });
  const [showBuild, setShowBuild] = useState(() => {
    try { return localStorage.getItem('dl_showBuild') === '1'; } catch { return false; }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  useEffect(() => {
    try {
      if (myHero) localStorage.setItem('dl_myHero', myHero);
      else localStorage.removeItem('dl_myHero');
      localStorage.setItem('dl_enemies', JSON.stringify(enemies));
      localStorage.setItem('dl_showBuild', showBuild ? '1' : '0');
    } catch {}
  }, [myHero, enemies, showBuild]);

  const roles = ['All', 'Tank', 'Carry', 'Mage', 'Support', 'Assassin'];
  const step = !myHero ? 1 : showBuild ? 3 : 2;

  const filteredHeroes = heroes.filter((hero) => {
    const russianName = heroNames[hero] || hero;
    const q = searchQuery.toLowerCase();
    const matchesSearch = hero.toLowerCase().includes(q) || russianName.toLowerCase().includes(q);
    const matchesRole = roleFilter === 'All' || heroRoles[hero] === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleEnemy = (hero) => {
    if (enemies.includes(hero)) setEnemies(enemies.filter((h) => h !== hero));
    else if (enemies.length < 6) setEnemies([...enemies, hero]);
  };

  const resetAll = () => {
    setMyHero(null); setEnemies([]); setShowBuild(false);
    setSearchQuery(''); setRoleFilter('All');
    try {
      localStorage.removeItem('dl_myHero');
      localStorage.removeItem('dl_enemies');
      localStorage.removeItem('dl_showBuild');
    } catch {}
  };

  const backToHeroSelect = () => {
    setMyHero(null); setEnemies([]); setShowBuild(false);
  };

    const buildRecommendation = () => {
    const buildData = getBuildForHero(myHero);
    const threatsSet = new Set();
    enemies.forEach((enemy) => {
      (heroThreats[enemy] || []).forEach((t) => threatsSet.add(t));
    });

    // Универсальная обработка: поддерживаем и старый формат (offense[]), и новый (offenseEarly/offenseLate)
    const toItem = (name) => (items[name] ? { name, item: items[name] } : null);
    const byCost = (a, b) => a.item.cost - b.item.cost;

    let offenseEarly = [];
    let offenseLate = [];

    if (buildData.offenseEarly || buildData.offenseLate) {
      // Новый формат
      offenseEarly = (buildData.offenseEarly || []).map(toItem).filter(Boolean).sort(byCost);
      offenseLate = (buildData.offenseLate || []).map(toItem).filter(Boolean).sort(byCost);
    } else if (Array.isArray(buildData.offense)) {
      // Старый формат: делим offense по цене пополам
      const mapped = buildData.offense.map(toItem).filter(Boolean);
      offenseEarly = mapped.filter((x) => x.item.cost <= 1600).sort(byCost);
      offenseLate = mapped.filter((x) => x.item.cost > 1600).sort(byCost);
    }

        // DEFENSE — фильтруем группы по угрозам врагов, потом сортируем по цене
    const usedDefense = new Set();
    const defenseItems = [];
    (buildData.defense || []).forEach((group) => {
      if (defenseItems.length >= 20) return;
      if (group.vsThreat === 'any' || threatsSet.has(group.vsThreat)) {
        for (const name of group.items) {
          if (items[name] && !usedDefense.has(name) && defenseItems.length < 20) {
            defenseItems.push({ name, item: items[name] });
            usedDefense.add(name);
          }
        }
      }
    });

    // Сортируем по возрастанию цены (от дешёвых к дорогим)
    defenseItems.sort((a, b) => a.item.cost - b.item.cost);

    // COUNTER — контр-предметы против конкретных врагов
    const counterScores = {};
    enemies.forEach((enemy) => {
      (heroCounters[enemy] || []).forEach((itemName) => {
        if (!counterScores[itemName]) counterScores[itemName] = { count: 0, enemies: [] };
        counterScores[itemName].count += 1;
        counterScores[itemName].enemies.push(enemy);
      });
    });
    const counterItems = Object.entries(counterScores)
      .map(([name, data]) => ({ name, ...items[name], count: data.count, counters: data.enemies }))
      .filter((it) => it.category && !usedDefense.has(it.name))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // UTILITY — редко берут
    const utilityList = utilityItems
      .filter((name) => items[name] && !usedDefense.has(name))
      .map((name) => ({ name, item: items[name] }));

    return { offenseEarly, offenseLate, defenseItems, counterItems, utilityList };
  };

  const renderScreen = () => {
    if (!myHero) {
      return (
        <>
          <header className="header">
            <Garland /><Snowfall />
            <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
            <p>Шаг 1 — выбери своего героя</p>
          </header>
          <main className="content">
            <div className="search-filter-bar">
              <input type="text" className="search-input"
                placeholder="Поиск героя (например, Haze или Пелена)..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <div className="role-filters">
                {roles.map((role) => (
                  <button key={role}
                    className={`role-filter-btn ${roleFilter === role ? 'active' : ''}`}
                    onClick={() => setRoleFilter(role)}
                    style={{ '--filter-color': role === 'All' ? '#ffae3c' : roleColors[role] }}>
                    <span className="role-filter-ru">{roleNamesPlural[role]}</span>
                    <span className="role-filter-en">{role}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="hero-grid">
              {filteredHeroes.map((hero) => (
                <HeroCard key={hero} name={hero} onClick={() => setMyHero(hero)} />
              ))}
            </div>
            {filteredHeroes.length === 0 && (
              <p className="hint">По вашему запросу ничего не найдено.</p>
            )}
          </main>
          <aside className="mission-block">
            <p>Этот сайт разработан для новых игроков в Deadlock,</p>
            <p>чтобы новичкам было проще начать играть и осваиваться в игре,</p>
            <p>не теряя время на раздумья что и когда покупать,</p>
            <p>сайт делает сборку операясь на тип вашего героя,</p>
            <p>тип врагов которые играют против вас</p>
            <p>и популярные сборки из интернета,</p>
            <p>понятное дело что вариаций и ситуация очень много,</p>
            <p>я столкнулся с этой проблемой когда начал играть в дедлок</p>
            <p>и решил помочь остальным, чтобы им не казалось это сложным.</p>
          </aside>
        </>
      );
    }

    if (showBuild) {
            const { offenseEarly, offenseLate, defenseItems, counterItems, utilityList } = buildRecommendation();

      return (
        <>
          <div className="top-nav">
            <button className="top-nav-btn" onClick={() => setShowBuild(false)}>← К выбору врагов</button>
            <button className="top-nav-btn primary" onClick={resetAll}>Начать заново</button>
          </div>
          <header className="header">
            <Garland /><Snowfall />
            <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
          </header>
          <main className="content">
            <VersusHeader myHero={myHero} enemies={enemies} />

                        <section>
              <h2 className="section-title">Основные предметы</h2>
              <div className="build-section">
                <div className="build-column">
                  <h3 className="build-column-title buff">Усиление твоего героя</h3>

                  <h4 className="build-subtitle">Начальные</h4>
                  <div className="build-column-grid">
                    {offenseEarly.map((it) => (
                      <BuildItem key={it.name} name={it.name} item={it.item} />
                    ))}
                  </div>

                  <h4 className="build-subtitle">Лейт</h4>
                  <div className="build-column-grid">
                    {offenseLate.map((it) => (
                      <BuildItem key={it.name} name={it.name} item={it.item} />
                    ))}
                  </div>
                </div>
                <div className="build-column">
                  <h3 className="build-column-title def">Защита</h3>
                  <div className="build-column-grid">
                    {defenseItems.map((it) => (
                      <BuildItem key={it.name} name={it.name} item={it.item} />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="section-title">Ситуативно</h2>
              <div className="build-section">
                <div className="build-column">
                  <h3 className="build-column-title">Контр-предметы</h3>
                  <div className="build-column-grid">
                    {counterItems.map((it) => (
                      <BuildItem key={it.name} name={it.name} item={it} counters={it.counters} />
                    ))}
                  </div>
                </div>
                <div className="build-column">
                  <h3 className="build-column-title">Редко берут</h3>
                  <div className="build-column-grid">
                    {utilityList.map((it) => (
                      <BuildItem key={it.name} name={it.name} item={it.item} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </main>
        </>
      );
    }

    return (
      <>
        <div className="top-nav">
          <button className="top-nav-btn" onClick={backToHeroSelect}>← К выбору героя</button>
        </div>
        <header className="header">
          <Garland /><Snowfall />
          <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
          <p>Шаг 2 — выбери 6 противников</p>
        </header>
        <main className="content">
          <div className="my-hero-bar">
            <span>
              Твой герой: <strong>{myHero}</strong>
              {heroRoles[myHero] && (
                <span className="hero-role"> ({roleNames[heroRoles[myHero]]} / {heroRoles[myHero]})</span>
              )}
            </span>
            <button className="btn-small" onClick={resetAll}>Сменить</button>
          </div>

          <div className="enemy-slots">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`enemy-slot ${enemies[i] ? 'filled' : ''}`}
                onClick={() => enemies[i] && toggleEnemy(enemies[i])}>
                {enemies[i] ? <EnemySlot heroName={enemies[i]} /> : `Слот ${i + 1}`}
              </div>
            ))}
          </div>

          <p className="hint">Выбрано: {enemies.length} / 6. Кликни по герою, чтобы добавить или убрать.</p>

          <div className="build-button-wrap">
            <button className="btn-primary" disabled={enemies.length !== 6}
              onClick={() => setShowBuild(true)}>
              {enemies.length === 6 ? 'Показать сборку →' : `Выбери ещё ${6 - enemies.length}`}
            </button>
          </div>

          <div className="hero-grid">
            {heroes.filter((h) => h !== myHero).map((hero) => {
              const isSelected = enemies.includes(hero);
              const isFull = enemies.length >= 6 && !isSelected;
              return (
                <HeroCard key={hero} name={hero} isSelected={isSelected}
                  disabled={isFull} onClick={() => toggleEnemy(hero)} />
              );
            })}
          </div>
        </main>
      </>
    );
  };

  return (
    <div className="app">
      <AnimatedBackground step={step} />
      {renderScreen()}
      <Footer />
    </div>
  );
}

export default App;