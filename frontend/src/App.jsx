import { useEffect, useMemo, useState } from 'react';
import { fetchJourney } from './api.js';
import Icon from './components/Icon.jsx';

// Image paths from the API and the markup start with "/" (e.g. /images/x.jpg), which
// points at the domain root. Prefix Vite's base so they resolve under /history/ in production.
const assetUrl = (path) =>
  path && path.startsWith('/') ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path;

const SECTION_LABELS = [
  ['story', 'The story'],
  ['dailyLife', 'How people lived'],
  ['powerLaw', 'Power & law'],
  ['beliefs', 'Beliefs'],
  ['turningPoint', 'Turning point'],
  ['darkSide', 'The dark side'],
  ['legacy', 'Why it still matters'],
  ['debate', 'Debate it'],
];

function EraDetail({ era }) {
  return (
    <div className="era-detail">
      <div className="detail-grid">
        {SECTION_LABELS.map(([key, label]) => (
          <div key={key} className="detail-block">
            <h4>{label}</h4>
            <p>{era.sections[key]}</p>
          </div>
        ))}
        <div className="detail-block">
          <h4>Key inventions</h4>
          <ul>
            {era.sections.inventions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="coming-soon">Chapter preview — the full story, maps, and quizzes for this era come next.</p>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [openEra, setOpenEra] = useState(null);
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');

  const load = () => {
    setError(null);
    fetchJourney().then(setData).catch((e) => setError(e.message));
  };

  useEffect(load, []);

  const regions = useMemo(
    () => ['All', ...new Set((data?.civilizations ?? []).map((c) => c.region))],
    [data],
  );

  const q = query.trim().toLowerCase();
  const eras = (data?.eras ?? []).filter(
    (e) => !q || JSON.stringify(e).toLowerCase().includes(q),
  );
  const civs = (data?.civilizations ?? []).filter(
    (c) =>
      (region === 'All' || c.region === region) &&
      (!q || JSON.stringify(c).toLowerCase().includes(q)),
  );
  const trails = (data?.trails ?? []).filter(
    (t) => !q || JSON.stringify(t).toLowerCase().includes(q),
  );

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#top">
          <Icon name="globe" size={22} /> The Human Journey
        </a>
        <nav>
          <a href="#journey">Journey</a>
          <a href="#civilizations">Civilizations</a>
          <a href="#trails">Theme trails</a>
        </nav>
        <input
          className="search"
          type="search"
          placeholder="Search eras, places, ideas…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search"
        />
      </header>

      <section className="hero" id="top">
        <img src={assetUrl('/images/hero-earth.jpg')} alt="Earth seen from space" />
        <div className="hero-overlay">
          <p className="eyebrow">13.8 billion years · 12 eras · one story: yours</p>
          <h1>How did we get here?</h1>
          <p className="hero-sub">
            From the Big Bang to dinosaurs, first farmers, great civilizations, world wars,
            and the phone in your pocket — travel the whole journey.
          </p>
          <a className="cta" href="#journey">Start the journey ↓</a>
        </div>
      </section>

      {error && (
        <div className="notice" role="alert">
          <p>Could not reach the history API ({error}). Is the PHP backend running on port 8000?</p>
          <button type="button" onClick={load}>Try again</button>
        </div>
      )}
      {!data && !error && <p className="notice">Loading the journey…</p>}

      {data && (
        <main>
          <section id="journey" className="section">
            <h2>The Journey</h2>
            <p className="section-sub">Twelve eras, in order. Tap any stop to open its chapter preview.</p>
            <div className="timeline">
              {eras.map((era, i) => (
                <article
                  key={era.slug}
                  className={`era-card ${i % 2 ? 'right' : 'left'}`}
                  style={{ '--accent': era.color }}
                >
                  <div className="era-node">
                    <Icon name={era.icon} size={26} />
                  </div>
                  <div className="era-body">
                    <img src={assetUrl(era.image)} alt={era.imageAlt} loading="lazy" />
                    <div className="era-text">
                      <p className="era-period">
                        Era {era.order} · {era.period}
                      </p>
                      <h3>{era.title}</h3>
                      <p className="era-hook">{era.hook}</p>
                      <p>{era.summary}</p>
                      <ul className="highlights">
                        {era.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {era.themes.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="explore"
                        aria-expanded={openEra === era.slug}
                        onClick={() => setOpenEra(openEra === era.slug ? null : era.slug)}
                      >
                        {openEra === era.slug ? 'Close chapter' : 'Explore this era'}
                      </button>
                      {openEra === era.slug && <EraDetail era={era} />}
                    </div>
                  </div>
                </article>
              ))}
              {eras.length === 0 && <p className="notice">No eras match “{query}”.</p>}
            </div>
          </section>

          <section id="civilizations" className="section">
            <h2>Civilizations</h2>
            <p className="section-sub">
              Every major civilization, same template: where, when, how society worked, law,
              beliefs, inventions, daily life, rise and fall.
            </p>
            <div className="chips">
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={region === r ? 'chip active' : 'chip'}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="civ-grid">
              {civs.map((c) => (
                <article key={c.name} className="civ-card">
                  {c.image ? (
                    <img src={assetUrl(c.image)} alt={c.name} loading="lazy" />
                  ) : (
                    <div className="civ-icon">
                      <Icon name={c.icon} size={40} />
                    </div>
                  )}
                  <div className="civ-text">
                    <h3>{c.name}</h3>
                    <p className="civ-meta">{c.region} · {c.period}</p>
                    <p className="civ-setting">{c.setting}</p>
                    <p>{c.knownFor}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="trails" className="section">
            <h2>Theme Trails</h2>
            <p className="section-sub">Follow one thread across all twelve eras.</p>
            <div className="trail-grid">
              {trails.map((t) => (
                <article key={t.slug} className="trail-card" style={{ '--accent': t.color }}>
                  <div className="trail-head">
                    <Icon name={t.icon} size={28} />
                    <h3>{t.title}</h3>
                  </div>
                  <p>{t.description}</p>
                  <ol className="trail-steps">
                    {t.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer>
        <p>The Human Journey — history for teenagers. Images via Wikimedia Commons; see image credits in the project.</p>
      </footer>
    </div>
  );
}
