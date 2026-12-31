import React from 'react'
import { SPECIMENS, SKILL_MAP } from '../data/content.js'
import { t, pick } from '../i18n.js'
import { SpecimenIcon, SkillIcon } from './Icons.jsx'

export default function Museum({ lang, collected = [] }) {
  const set = new Set(collected)
  return (
    <section className="panel museum-panel">
      <header className="panel-head">
        <div>
          <p className="eyebrow mono">CONFIG / 03 · {set.size} / {SPECIMENS.length}</p>
          <h2>{t(lang, 'museumTitle')}</h2>
          <p className="panel-desc">{t(lang, 'museumDesc')}</p>
        </div>
      </header>

      <div className="museum-grid">
        {SPECIMENS.map((sp) => {
          const found = set.has(sp.id)
          const skill = SKILL_MAP[sp.skill]
          return (
            <article key={sp.id} className={`specimen-card ${found ? 'found' : 'locked'}`}>
              <div className="specimen-visual">
                <SpecimenIcon shape={sp.shape} size={62} />
                <span className="mono code">{sp.code}</span>
              </div>
              <div className="specimen-body">
                <div className="specimen-title-row">
                  <h3>{found ? pick(sp.name, lang) : t(lang, 'undiscovered')}</h3>
                  <span className={`mono tag ${found ? 'tag-on' : ''}`}>
                    {found ? t(lang, 'discovered') : t(lang, 'undiscovered')}
                  </span>
                </div>
                {found ? (
                  <>
                    <p className="specimen-trigger"><b>{t(lang, 'howTrigger')}:</b> {pick(sp.trigger, lang)}</p>
                    <p>{pick(sp.explanation, lang)}</p>
                    <p className="specimen-fix"><b>{t(lang, 'fix')}:</b> {pick(sp.fix, lang)}</p>
                    <div className="specimen-skill">
                      <SkillIcon name={skill?.icon} size={14} />
                      <span>{pick(skill?.name, lang)}</span>
                    </div>
                  </>
                ) : (
                  <p className="locked-hint mono">---</p>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
