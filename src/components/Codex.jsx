import React, { useState } from 'react'
import { SKILLS, SPECIMENS } from '../data/content.js'
import { t, pick } from '../i18n.js'
import { SkillIcon, UiIcon } from './Icons.jsx'

export default function Codex({ lang }) {
  const [active, setActive] = useState(SKILLS[0].id)
  const skill = SKILLS.find((s) => s.id === active) || SKILLS[0]
  const related = SPECIMENS.find((sp) => sp.skill === skill.id)

  return (
    <section className="panel codex-panel">
      <header className="panel-head">
        <div>
          <p className="eyebrow mono">CONFIG / 02 · 12 CARDS</p>
          <h2>{t(lang, 'codexTitle')}</h2>
          <p className="panel-desc">{t(lang, 'codexDesc')}</p>
        </div>
      </header>

      <div className="codex-layout">
        <div className="codex-grid">
          {SKILLS.map((s) => (
            <button
              key={s.id}
              className={`codex-card ${active === s.id ? 'selected' : ''}`}
              onClick={() => setActive(s.id)}
            >
              <div className="codex-card-top">
                <span className="skill-icon-wrap"><SkillIcon name={s.icon} size={20} /></span>
                <span className="mono code">{s.code}</span>
              </div>
              <h3>{pick(s.name, lang)}</h3>
              <p>{pick(s.oneLine, lang)}</p>
            </button>
          ))}
        </div>

        <aside className="codex-detail">
          <div className="detail-head">
            <span className="skill-icon-wrap large"><SkillIcon name={skill.icon} size={28} /></span>
            <div>
              <p className="mono code">{skill.code} / SKILL CARD</p>
              <h3>{pick(skill.name, lang)}</h3>
              <p className="detail-oneline">{pick(skill.oneLine, lang)}</p>
            </div>
          </div>

          <div className="detail-block">
            <h4><UiIcon name="info" size={15} /> {t(lang, 'principle')}</h4>
            <p>{pick(skill.principle, lang)}</p>
          </div>
          <div className="detail-block">
            <h4><UiIcon name="bolt" size={15} /> {t(lang, 'whenUse')}</h4>
            <p>{pick(skill.when, lang)}</p>
          </div>
          <div className="detail-block warn">
            <h4><UiIcon name="close" size={15} /> {t(lang, 'pitfall')}</h4>
            <p>{pick(skill.pitfall, lang)}</p>
          </div>
          <div className="keyword-row">
            {skill.keywords.map((k) => <span key={k} className="chip mono">{k}</span>)}
          </div>
          {related && (
            <div className="detail-link mono">
              {t(lang, 'specimenBadge')}: {pick(related.name, lang)} · {related.code}
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
