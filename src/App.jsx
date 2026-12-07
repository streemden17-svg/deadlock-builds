import { useState } from 'react';
import { heroes } from './data/heroes';
import { items } from './data/items';
import { heroCounters } from './data/counterRules';
import { getBuildForHero, heroRoles } from './data/heroBuilds';
import { heroImages } from './data/heroImages';
import { itemDescriptions } from './data/itemDescriptions';
import { itemNames } from './data/itemNames';
import { itemImages } from './data/itemImages';
import { heroNames } from './data/heroNames';
import './App.css';

const roleColors = {
  Tank: '#4a90d9',
  Carry: '#e05c5c',
  Mage: '#9b59b6',
  Support: '#2ecc71',
  Assassin: '#ff8c3c',
};

const roleNames = {
  Tank: 'Танк',
  Carry: 'Керри',
  Mage: 'Маг',
  Support: 'Поддержка',
  Assassin: 'Убийца',
};

const roleNamesPlural = {
  All: 'Все',
  Tank: 'Танки',
  Carry: 'Керри',
  Mage: 'Маги',
  Support: 'Поддержка',
  Assassin: 'Убийцы',
};

// Анимированный фон: три слоя, каждый со своей картинкой.
// Активный слой проявляется плавно, остальные скрыты.
function AnimatedBackground({ step }) {
  return (
    <div className="animated-background" aria-hidden="true">
      <div className={`bg-layer bg-step-1 ${step === 1 ? 'active' : ''}`} />
      <div className={`bg-layer bg-step-2 ${step === 2 ? 'active' : ''}`} />
      <div className={`bg-layer bg-step-3 ${step === 3 ? 'active' : ''}`} />
    </div>
  );
}

// Новогодний снег
function Snowfall() {
  // Создаём снежинки один раз при загрузке, чтобы не пересоздавались при рендерах
  const [flakes] = useState(() =>
    Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 10,
      size: 0.6 + Math.random() * 0.9,
      opacity: 0.4 + Math.random() * 0.5,
    }))
  );

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            fontSize: `${f.size}em`,
            opacity: f.opacity,
          }}
        >
          ❅
        </span>
      ))}
    </div>
  );
}

function Garland() {
  const colors = ['#ff4d4d', '#ffae3c', '#ffe14d', '#4dff7a', '#4d9dff', '#c94dff'];
  const count = 26;
  const HEIGHT = 48; // высота «полотна» гирлянды в пикселях

  // Раскладываем лампочки по синусоиде
  const bulbs = Array.from({ length: count }).map((_, i) => {
    const t = i / (count - 1); // 0..1
    const x = 4 + t * 92; // 4%..96% — с отступами от краёв
    const y = HEIGHT / 2 + Math.sin(t * Math.PI * 3) * (HEIGHT / 2 - 8); // 3 волны
    return {
      x,
      y,
      color: colors[i % colors.length],
      delay: (i % 6) * 0.25,
    };
  });

  const wirePoints = bulbs.map((b) => `${b.x},${b.y}`).join(' ');

  return (
    <div className="garland" aria-hidden="true">
      <svg
        className="garland-wire"
        viewBox={`0 0 100 ${HEIGHT}`}
        preserveAspectRatio="none"
      >
        <polyline
          points={wirePoints}
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="garland-bulb"
          style={{
            left: `${b.x}%`,
            top: `${b.y}px`,
            backgroundColor: b.color,
            color: b.color,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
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
      className={`hero-card ${isSelected ? 'selected-card' : ''} ${
        disabled ? 'disabled-card' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      style={{ '--role-color': roleColor }}
    >
      <div className="hero-card-img-wrap">
        {showImg ? (
          <img
            src={image}
            alt={name}
            className="hero-card-img"
            onError={() => setImgFailed(true)}
            loading="lazy"
          />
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
        <img
          src={image}
          alt={heroName}
          className="enemy-slot-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="enemy-slot-fallback">{heroName.charAt(0)}</div>
      )}
      <span className="enemy-slot-name">{heroName}</span>
    </>
  );
}

function BuildItem({ name, item, counters }) {
  if (!item) return null;
  const desc = itemDescriptions[name];
  const image = itemImages[name];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="build-item">
      <div className="build-item-main">
        <div className="build-item-img-wrap">
          {image && !imgFailed ? (
            <img
              src={image}
              alt={name}
              className="build-item-img"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="build-item-img-fallback">{name.charAt(0)}</div>
          )}
        </div>
        <div className="build-item-text">
          <div className="build-item-header">
            <span className="build-item-name">
              {name} {itemNames[name] ? `/ ${itemNames[name]}` : ''}
            </span>
            <span className={`build-item-tier tier-${item.tier}`}>T{item.tier}</span>
          </div>
          <div className="build-item-meta">
            <span>{item.category}</span>
            <span>{item.cost} souls</span>
          </div>
          {desc && <div className="build-item-desc">{desc}</div>}
          {counters && counters.length > 0 && (
            <div className="build-item-counters">
              Контрит: {counters.join(', ')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [myHero, setMyHero] = useState(null);
  const [enemies, setEnemies] = useState([]);
  const [showBuild, setShowBuild] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const roles = ['All', 'Tank', 'Carry', 'Mage', 'Support', 'Assassin'];

  // Определяем текущий шаг для фона
  const step = !myHero ? 1 : showBuild ? 3 : 2;

  const filteredHeroes = heroes.filter((hero) => {
    const russianName = heroNames[hero] || hero;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      hero.toLowerCase().includes(q) || russianName.toLowerCase().includes(q);
    const matchesRole = roleFilter === 'All' || heroRoles[hero] === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleEnemy = (hero) => {
    if (enemies.includes(hero)) {
      setEnemies(enemies.filter((h) => h !== hero));
    } else if (enemies.length < 6) {
      setEnemies([...enemies, hero]);
    }
  };

  const resetAll = () => {
    setMyHero(null);
    setEnemies([]);
    setShowBuild(false);
    setSearchQuery('');
    setRoleFilter('All');
  };

  const buildRecommendation = () => {
    const counterScores = {};
    enemies.forEach((enemy) => {
      const counterItems = heroCounters[enemy] || [];
      counterItems.forEach((itemName) => {
        if (!counterScores[itemName]) {
          counterScores[itemName] = { count: 0, enemies: [] };
        }
        counterScores[itemName].count += 1;
        counterScores[itemName].enemies.push(enemy);
      });
    });

    return Object.entries(counterScores)
      .map(([name, data]) => ({
        name,
        ...items[name],
        count: data.count,
        counters: data.enemies,
      }))
      .filter((it) => it.category)
      .sort((a, b) => b.count - a.count);
  };

  const renderScreen = () => {
    // ЭКРАН 1: выбор героя
    if (!myHero) {
      return (
        <>
          <header className="header">
            <Garland />
            <Snowfall />
            <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
            <p>Шаг 1 — выбери своего героя</p>
          </header>
          <main className="content">
            <div className="search-filter-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Поиск героя (например, Haze или Пелена)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="role-filters">
                {roles.map((role) => (
                  <button
                    key={role}
                    className={`role-filter-btn ${roleFilter === role ? 'active' : ''}`}
                    onClick={() => setRoleFilter(role)}
                    style={{
                      '--filter-color': role === 'All' ? '#ffae3c' : roleColors[role],
                    }}
                  >
                    <span className="role-filter-ru">{roleNamesPlural[role]}</span>
                    <span className="role-filter-en">{role}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="hero-grid">
              {filteredHeroes.map((hero) => (
                <HeroCard
                  key={hero}
                  name={hero}
                  onClick={() => setMyHero(hero)}
                />
              ))}
            </div>
            {filteredHeroes.length === 0 && (
              <p className="hint">По вашему запросу ничего не найдено.</p>
            )}
          </main>
        </>
      );
    }

    // ЭКРАН 3: результат
    if (showBuild) {
      const buildData = getBuildForHero(myHero);
      const baseBuild = buildData.core;
      const counterItems = buildRecommendation();

      return (
        <>
          <header className="header">
            <Garland />
            <Snowfall />
            <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
            <p>
              <strong className="hero-name">{myHero}</strong>{' '}
              <span className="hero-role">({buildData.role})</span>{' '}
              против: {enemies.join(', ')}
            </p>
          </header>
          <main className="content">
            <section>
              <h2 className="section-title">Базовое ядро</h2>
              <div className="build-list">
                {baseBuild.map((name) => (
                  <BuildItem key={name} name={name} item={items[name]} />
                ))}
              </div>
            </section>

            {counterItems.length > 0 && (
              <section>
                <h2 className="section-title">Контр-предметы под врагов</h2>
                <div className="build-list">
                  {counterItems.map((it) => (
                    <BuildItem
                      key={it.name}
                      name={it.name}
                      item={it}
                      counters={it.counters}
                    />
                  ))}
                </div>
              </section>
            )}

            <div className="build-actions">
              <button className="btn-back" onClick={() => setShowBuild(false)}>
                ← Назад к выбору врагов
              </button>
              <button className="btn-back" onClick={resetAll}>
                Начать заново
              </button>
            </div>
          </main>
        </>
      );
    }

    // ЭКРАН 2: выбор врагов
    return (
      <>
        <header className="header">
          <Garland />
          <Snowfall />
          <h1 className="deadlock-title">DEADLOCK BUILDS</h1>
          <p>Шаг 2 — выбери 6 противников</p>
        </header>
        <main className="content">
          <div className="my-hero-bar">
            <span>
              Твой герой: <strong>{myHero}</strong>
              {heroRoles[myHero] && (
                <span className="hero-role">
                  {' '}({roleNames[heroRoles[myHero]]} / {heroRoles[myHero]})
                </span>
              )}
            </span>
            <button className="btn-small" onClick={resetAll}>
              Сменить
            </button>
          </div>

          <div className="enemy-slots">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`enemy-slot ${enemies[i] ? 'filled' : ''}`}
                onClick={() => enemies[i] && toggleEnemy(enemies[i])}
              >
                {enemies[i] ? <EnemySlot heroName={enemies[i]} /> : `Слот ${i + 1}`}
              </div>
            ))}
          </div>

          <p className="hint">
            Выбрано: {enemies.length} / 6. Кликни по герою, чтобы добавить или убрать.
          </p>

          <div className="build-button-wrap">
            <button
              className="btn-primary"
              disabled={enemies.length !== 6}
              onClick={() => setShowBuild(true)}
            >
              {enemies.length === 6
                ? 'Показать сборку →'
                : `Выбери ещё ${6 - enemies.length}`}
            </button>
          </div>

          <div className="hero-grid">
            {heroes
              .filter((h) => h !== myHero)
              .map((hero) => {
                const isSelected = enemies.includes(hero);
                const isFull = enemies.length >= 6 && !isSelected;
                return (
                  <HeroCard
                    key={hero}
                    name={hero}
                    isSelected={isSelected}
                    disabled={isFull}
                    onClick={() => toggleEnemy(hero)}
                  />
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