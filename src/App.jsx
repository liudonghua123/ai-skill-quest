import React, { useEffect, useState } from 'react'
import { t } from './i18n.js'
import Backdrop from './components/Backdrop.jsx'
import Countdown from './components/Countdown.jsx'
import PlayView from './components/PlayView.jsx'
import Codex from './components/Codex.jsx'
import Museum from './components/Museum.jsx'
import Certificate from './components/Certificate.jsx'
import Settings from './components/Settings.jsx'
import { UiIcon } from './components/Icons.jsx'

const PREFS_KEY = 'sf2026:prefs'
const PROGRESS_KEY = 'sf2026:progress'

const DEFAULT_PREFS = { lang: 'zh', theme: 'dark', accent: 'cyan', navbar: 'top' }
const DEFAULT_PROGRESS = { stars: {}, specimens: [], attempts: {} }

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback
  } catch { return fallback }
}

export default function App() {
  const [prefs, setPrefs] = useState(() => load(PREFS_KEY, DEFAULT_PREFS))
  const [progress, setProgress] = useState(() => load(PROGRESS_KEY, DEFAULT_PROGRESS))
  const [tab, setTab] = useState('play')
  const [mode, setMode] = useState('quest')
  const lang = prefs.lang || 'zh'

  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
    const root = document.documentElement
    const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches
    const resolved = prefs.theme === 'system' ? (prefersLight ? 'light' : 'dark') : prefs.theme
    root.dataset.theme = resolved
    root.dataset.accent = prefs.accent || 'cyan'
    root.dataset.nav = prefs.navbar || 'top'
    root.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [prefs])

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  }, [progress])

  const handleResult = (level, ev) => {
    setProgress((prev) => {
      const stars = { ...prev.stars }
      if (ev.passed) stars[level.id] = Math.max(stars[level.id] || 0, ev.stars)
      const specimens = ev.specimenId && !prev.specimens.includes(ev.specimenId)
        ? [...prev.specimens, ev.specimenId]
        : prev.specimens
      return {
        stars,
        specimens,
        attempts: { ...prev.attempts, [level.id]: (prev.attempts[level.id] || 0) + 1 }
      }
    })
  }

  const resetProgress = () => {
    if (!window.confirm(t(lang, 'confirmReset'))) return
    setProgress({ stars: {}, specimens: [], attempts: {} })
  }

  const navItems = [
    { id: 'play', key: 'navPlay', icon: 'play' },
    { id: 'codex', key: 'navCodex', icon: 'codex' },
    { id: 'museum', key: 'navMuseum', icon: 'museum' },
    { id: 'cert', key: 'navCert', icon: 'cert' },
    { id: 'settings', key: 'navSettings', icon: 'settings' }
  ]

  const totalStars = Object.values(progress.stars).reduce((a, b) => a + b, 0)

  return (
    <div className="app-shell">
      <Backdrop />

      <header className="navbar">
        <button className="brand" onClick={() => { setTab('play'); setMode('quest') }}>
          <span className="brand-mark">
            <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="18" cy="18" r="6" /><circle cx="18" cy="4.5" r="2.2" /><circle cx="30" cy="25" r="2.2" /><circle cx="6" cy="25" r="2.2" />
              <path d="M18 12V6.7M23.2 21l5.2 3M12.8 21l-5.2 3" />
            </svg>
          </span>
          <span className="brand-text">
            <b>{t(lang, 'brand')}</b>
            <small className="mono">{t(lang, 'brandSub')}</small>
          </span>
        </button>

        <nav className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <UiIcon name={item.icon} size={16} />
              <span>{t(lang, item.key)}</span>
              {item.id === 'museum' && progress.specimens.length > 0 && (
                <em className="mono nav-count">{progress.specimens.length}</em>
              )}
            </button>
          ))}
        </nav>

        <div className="nav-right mono">
          <button className="lang-quick" onClick={() => setPrefs({ ...prefs, lang: lang === 'zh' ? 'en' : 'zh' })}>
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
        </div>
      </header>

      <main className="main-content">
        {tab === 'play' && (
          <section className="hero">
            <div className="hero-copy">
              <div className="hero-tag mono"><span className="dot" /> {t(lang, 'heroTag')}</div>
              <Countdown lang={lang} />
              <h1>{t(lang, 'heroTitle')}<br /><span>{t(lang, 'heroTitle2')}</span></h1>
              <p className="hero-desc">{t(lang, 'heroDesc')}</p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => { setTab('play'); setMode('quest'); document.querySelector('.play-panel')?.scrollIntoView({ behavior: 'smooth' }) }}>
                  <UiIcon name="bolt" size={16} /> {t(lang, 'heroStart')}
                </button>
                <button className="btn btn-ghost" onClick={() => setTab('codex')}>
                  <UiIcon name="codex" size={16} /> {t(lang, 'heroCodex')}
                </button>
              </div>
              <div className="hero-stats mono">
                <div><b>{Object.keys(progress.stars).length}</b><span>/ 8 {t(lang, 'statLevels')}</span></div>
                <div><b>{totalStars}</b><span>/ 24 {t(lang, 'statStars')}</span></div>
                <div><b>{progress.specimens.length}</b><span>/ 8 {t(lang, 'statSpecimens')}</span></div>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <svg viewBox="0 0 420 340" className="hero-svg">
                <defs>
                  <linearGradient id="hero-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <circle cx="210" cy="170" r="130" fill="none" stroke="url(#hero-grad)" strokeWidth="1" strokeDasharray="3 9" className="spin-slow" />
                <circle cx="210" cy="170" r="96" fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1" className="spin-rev" />
                <circle cx="210" cy="170" r="58" fill="var(--accent)" fillOpacity="0.08" stroke="url(#hero-grad)" strokeWidth="1.5" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i / 12) * Math.PI * 2 - Math.PI / 2
                  const x = 210 + Math.cos(a) * 130
                  const y = 170 + Math.sin(a) * 130
                  return (
                    <g key={i} className={`hero-node ${i < Object.keys(progress.stars).length + 2 ? 'lit' : ''}`}>
                      <line x1="210" y1="170" x2={x} y2={y} stroke="var(--accent)" strokeOpacity="0.22" />
                      <circle cx={x} cy={y} r={i < Object.keys(progress.stars).length + 2 ? 5.5 : 3.5} />
                    </g>
                  )
                })}
                <text x="210" y="175" textAnchor="middle" className="hero-svg-label mono">12 SKILLS</text>
                <text x="210" y="196" textAnchor="middle" className="hero-svg-sub mono">8 MISSIONS</text>
              </svg>
            </div>
          </section>
        )}

        {tab === 'play' && <PlayView lang={lang} progress={progress} onResult={handleResult} mode={mode} setMode={setMode} />}
        {tab === 'codex' && <Codex lang={lang} />}
        {tab === 'museum' && <Museum lang={lang} collected={progress.specimens} />}
        {tab === 'cert' && <Certificate lang={lang} progress={{ ...progress, accent: prefs.accent }} />}
        {tab === 'settings' && <Settings lang={lang} prefs={prefs} onChange={setPrefs} onReset={resetProgress} progress={progress} />}

        <footer className="footer mono">
          <span>SKILLFORGE 2026</span>
          <span>{t(lang, 'footer')}</span>
        </footer>
      </main>
    </div>
  )
}
