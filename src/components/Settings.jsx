import React from 'react'
import { t } from '../i18n.js'

const ACCENTS = [
  { id: 'cyan', key: 'accentCyan', swatch: '#4ee6d0' },
  { id: 'amber', key: 'accentAmber', swatch: '#f7b955' },
  { id: 'violet', key: 'accentViolet', swatch: '#a78bfa' },
  { id: 'coral', key: 'accentCoral', swatch: '#fb7185' }
]

export default function Settings({ lang, prefs, onChange, onReset, progress }) {
  const set = (key, value) => onChange({ ...prefs, [key]: value })
  const cleared = Object.keys(progress.stars).length

  return (
    <section className="panel settings-panel">
      <header className="panel-head">
        <div>
          <p className="eyebrow mono">CONFIG / 04</p>
          <h2>{t(lang, 'settingsTitle')}</h2>
        </div>
      </header>

      <div className="settings-grid">
        <div className="setting-block">
          <label>{t(lang, 'language')}</label>
          <div className="seg-group">
            <button className={`seg ${lang === 'zh' ? 'on' : ''}`} onClick={() => set('lang', 'zh')}>简体中文</button>
            <button className={`seg ${lang === 'en' ? 'on' : ''}`} onClick={() => set('lang', 'en')}>English</button>
          </div>
        </div>

        <div className="setting-block">
          <label>{t(lang, 'theme')}</label>
          <div className="seg-group">
            {['system', 'light', 'dark'].map((v) => (
              <button key={v} className={`seg ${prefs.theme === v ? 'on' : ''}`} onClick={() => set('theme', v)}>
                {t(lang, 'theme' + v[0].toUpperCase() + v.slice(1))}
              </button>
            ))}
          </div>
        </div>

        <div className="setting-block">
          <label>{t(lang, 'accent')}</label>
          <div className="swatch-row">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                className={`swatch ${prefs.accent === a.id ? 'on' : ''}`}
                style={{ '--sw': a.swatch }}
                onClick={() => set('accent', a.id)}
                title={t(lang, a.key)}
                aria-label={t(lang, a.key)}
              >
                <span />
                <em>{t(lang, a.key)}</em>
              </button>
            ))}
          </div>
        </div>

        <div className="setting-block">
          <label>{t(lang, 'navbar')}</label>
          <div className="seg-group">
            <button className={`seg ${prefs.navbar === 'top' ? 'on' : ''}`} onClick={() => set('navbar', 'top')}>{t(lang, 'navTop')}</button>
            <button className={`seg ${prefs.navbar === 'side' ? 'on' : ''}`} onClick={() => set('navbar', 'side')}>{t(lang, 'navSide')}</button>
          </div>
        </div>
      </div>

      <div className="danger-row">
        <div className="mono muted">{t(lang, 'progress')}: {cleared} / 8 · {progress.specimens.length} / 8</div>
        <button className="btn btn-ghost btn-sm" onClick={onReset}>{t(lang, 'resetProgress')}</button>
      </div>
    </section>
  )
}
