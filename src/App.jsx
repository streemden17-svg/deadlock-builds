import { useState } from 'react';
import { heroes } from './data/heroes';
import { items } from './data/items';
import { heroCounters } from './data/counterRules';
import { getBuildForHero, heroRoles } from './data/heroBuilds';
import { heroImages } from './data/heroImages';
import { itemDescriptions } from './data/itemDescriptions';
import { itemNames } from './data/itemNames';
import { itemImages } from './data/itemImages';
import './App.css';

function Footer() {
  return (
    <footer className="footer">
      <p>
        Deadlock Builds — сделан фанатом для фанатов ·{' '}
        <a
          href="https://github.com/streemden17-svg/deadlock-builds"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}

function HeroCard({ name, isSelected, disabled, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);
  const image = heroImages[name];
  const showImg = image && !imgFailed;

  return (
    <button
      className={`hero-card ${isSelected ? 'selected-card' : ''} ${
        disabled ? 'disabled-card' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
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
      </div>
      <span className="hero-card-name">{name}</span>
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
  const [imgFailed, setImgFailed] = useState(false); // <-- Состояние для ошибки загрузки

  return (
    <div className="build-item">
      <div className="build-item-main">
        <div className="build-item-img-wrap">
          {image && !imgFailed ? ( // <-- Если картинка есть и не сломалась — показываем её
            <img
              src={image}
              alt={name}
              className="build-item-img"
              onError={() => setImgFailed(true)} // <-- Ловим ошибку загрузки
            />
          ) : (
            <div className="build-item-img-fallback"> {/* <-- Заглушка */}
              {name.charAt(0)}
            </div>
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

  if (!myHero) {
    return (
      <div className="app">
        <header className="header">
          <h1>Deadlock Builds</h1>
          <p>Шаг 1 — выбери своего героя</p>
        </header>
        <main className="content">
          <div className="hero-grid">
            {heroes.map((hero) => (
              <HeroCard
                key={hero}
                name={hero}
                onClick={() => setMyHero(hero)}
              />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (showBuild) {
    const buildData = getBuildForHero(myHero);
    const baseBuild = buildData.core;
    const counterItems = buildRecommendation();

    return (
      <div className="app">
        <header className="header">
          <h1>Твоя сборка</h1>
          <p>
            <strong className="hero-name">{myHero}</strong>{' '}
            <span className="hero-role">({buildData.role})</span>
            {' '}против: {enemies.join(', ')}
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
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Deadlock Builds</h1>
        <p>Шаг 2 — выбери 6 противников</p>
      </header>
      <main className="content">
        <div className="my-hero-bar">
          <span>
            Твой герой: <strong>{myHero}</strong>
            {heroRoles[myHero] && (
              <span className="hero-role"> ({heroRoles[myHero]})</span>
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
      </main>
      <Footer />
    </div>
  );
}

export default App;