import React, { useEffect, useState } from 'react'
import { LEVELS, SKILLS, SKILL_MAP, SANDBOX_SCENARIOS, SPECIMEN_MAP, evaluate } from '../data/content.js'
import { t, pick } from '../i18n.js'
import { SkillIcon, UiIcon } from './Icons.jsx'
import BrainCore from './BrainCore.jsx'

function richText(text) {
  return String(text).split('\n').map((line, i) => (
    <React.Fragment key={i}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={j}>{part.slice(2, -2)}</strong>
          : <span key={j}>{part}</span>
      )}
      {i < String(text).split('\n').length - 1 && <br />}
    </React.Fragment>
  ))
}

function Typewriter({ text, speed = 10 }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    setN(0)
    if (!text) return
    const id = setInterval(() => {
      setN((prev) => {
        if (prev >= text.length) { clearInterval(id); return prev }
        return prev + 2
      })
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return <span>{richText(text.slice(0, n))}{n < text.length && <i className="caret" />}</span>
}

function TempSlider({ lang, value, onChange }) {
  const zone = value <= 0.3 ? 'low' : value <= 0.6 ? 'mid' : 'high'
  return (
    <div className="temp-control">
      <div className="temp-top">
        <span>{t(lang, 'tempLabel')}</span>
        <span className={`mono temp-val ${zone}`}>{value.toFixed(1)} · {t(lang, 'temp' + zone[0].toUpperCase() + zone.slice(1))}</span>
      </div>
      <input
        type="range" min="0" max="1" step="0.1" value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="temp-range"
        style={{ '--pct': `${value * 100}%` }}
        aria-label={t(lang, 'tempLabel')}
      />
      <div className="temp-scale mono"><span>0.0 {t(lang, 'tempLow')}</span><span>{t(lang, 'tempHint')}</span><span>{t(lang, 'tempHigh')} 1.0</span></div>
    </div>
  )
}

function SkillDeck({ lang, installed, onToggle, full }) {
  const set = new Set(installed)
  return (
    <div className="deck">
      <div className="deck-head">
        <h3>{t(lang, 'skillCount')} <span className="mono">12</span></h3>
        <span className="mono muted">{installed.length} / {full}</span>
      </div>
      <div className="deck-grid">
        {SKILLS.map((s) => {
          const on = set.has(s.id)
          return (
            <button
              key={s.id}
              className={`skill-card ${on ? 'installed' : ''}`}
              onClick={() => onToggle(s.id)}
              disabled={!on && installed.length >= full}
              title={pick(s.oneLine, lang)}
            >
              <div className="skill-card-top">
                <span className="skill-icon-wrap"><SkillIcon name={s.icon} size={18} /></span>
                <span className="mono code">{s.code}</span>
              </div>
              <h4>{pick(s.name, lang)}</h4>
              <p>{pick(s.oneLine, lang)}</p>
              <span className="skill-state mono">{on ? '− ' + t(lang, 'slotRemove') : '+ INSTALL'}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function PlayView({ lang, progress, onResult, mode, setMode }) {
  const [levelId, setLevelId] = useState('L1')
  const [installed, setInstalled] = useState([])
  const [temp, setTemp] = useState(0.2)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)
  const [hintOpen, setHintOpen] = useState(false)

  const [sbIndex, setSbIndex] = useState(0)
  const [sbInstalled, setSbInstalled] = useState([])
  const [sbTemp, setSbTemp] = useState(0.6)
  const [sbResult, setSbResult] = useState(null)
  const [sbRunning, setSbRunning] = useState(false)

  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0]
  const evaluation = result ? evaluate(level, installed, temp, lang) : null

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => {
      const ev = evaluate(level, installed, temp, lang)
      setResult(ev)
      setRunning(false)
      onResult(level, ev)
    }, 1150)
    return () => clearTimeout(id)
  }, [running])

  const selectLevel = (id) => {
    setLevelId(id)
    setInstalled([])
    setTemp(0.2)
    setResult(null)
    setHintOpen(false)
  }

  const toggleSkill = (id) => {
    setResult(null)
    setInstalled((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  const changeTemp = (v) => { setTemp(v); setResult(null) }

  const runInference = () => {
    if (installed.length === 0 || running) return
    setResult(null)
    setRunning(true)
  }

  const nextLevel = () => {
    const idx = LEVELS.findIndex((l) => l.id === level.id)
    if (idx < LEVELS.length - 1) selectLevel(LEVELS[idx + 1].id)
  }

  // Sandbox simulated synthesis
  const runSandbox = () => {
    if (sbInstalled.length === 0 || sbRunning) return
    setSbRunning(true)
    setSbResult(null)
    setTimeout(() => {
      const scenario = SANDBOX_SCENARIOS[sbIndex]
      const isCalm = sbTemp <= 0.35 && sbInstalled.length >= 2
      const chosen = isCalm ? scenario.calm : scenario.wild
      const notes = []
      const set = new Set(sbInstalled)
      if (set.has('rag')) notes.push(lang === 'zh' ? 'RAG：优先依据检索片段作答，而非凭记忆补全。' : 'RAG: answers from retrieved chunks instead of memory.')
      if (set.has('context')) notes.push(lang === 'zh' ? '上下文工程：压缩噪声，把关键约束放到高注意力区。' : 'Context engineering: prunes noise and places key constraints in high-attention zones.')
      if (set.has('guardrails')) notes.push(lang === 'zh' ? '护栏：证据不足时触发拒答与边界检查。' : 'Guardrails: refuse or flag when evidence is insufficient.')
      if (set.has('cot')) notes.push(lang === 'zh' ? '思维链：显式展开中间步骤，便于核对。' : 'Chain-of-thought: exposes checkable intermediate steps.')
      if (set.has('schema')) notes.push(lang === 'zh' ? '结构化输出：字段和类型受契约约束。' : 'Structured output: fields and types follow a contract.')
      if (set.has('fewshot')) notes.push(lang === 'zh' ? '少样本示例：输出风格向样例对齐。' : 'Few-shot: style aligns with your examples.')
      if (set.has('hitl')) notes.push(lang === 'zh' ? '人类在环：不确定处交由人确认。' : 'Human-in-the-loop: escalates uncertain calls to you.')
      if (sbTemp >= 0.6) notes.push(lang === 'zh' ? `温度 ${sbTemp.toFixed(1)}：采样更发散，创意上升、事实稳定性下降。` : `Temperature ${sbTemp.toFixed(1)}: more creative, less factually stable.`)
      else notes.push(lang === 'zh' ? `温度 ${sbTemp.toFixed(1)}：输出集中、可复现，适合严谨任务。` : `Temperature ${sbTemp.toFixed(1)}: focused and repeatable, suited to precise tasks.`)
      setSbResult({ text: pick(chosen, lang), notes })
      setSbRunning(false)
    }, 900)
  }

  return (
    <section className="panel play-panel">
      <div className="play-toolbar">
        <div className="mode-tabs">
          <button className={`mode-tab ${mode === 'quest' ? 'on' : ''}`} onClick={() => setMode('quest')}>
            <UiIcon name="bolt" size={15} /> {t(lang, 'modePlay')}
          </button>
          <button className={`mode-tab ${mode === 'sandbox' ? 'on' : ''}`} onClick={() => setMode('sandbox')}>
            <UiIcon name="spark" size={15} /> {t(lang, 'modeSandbox')}
          </button>
        </div>
        <div className="toolbar-progress mono">
          {t(lang, 'progress')} {Object.keys(progress.stars).length}/8 · {t(lang, 'star')}{' '}
          {Object.values(progress.stars).reduce((a, b) => a + b, 0)}/24
        </div>
      </div>

      {mode === 'quest' ? (
        <>
          <div className="level-map" role="navigation" aria-label={t(lang, 'levelSelect')}>
            {LEVELS.map((l) => {
              const stars = progress.stars[l.id] || 0
              return (
                <button
                  key={l.id}
                  className={`level-node ${l.id === level.id ? 'active' : ''} ${stars > 0 ? 'cleared' : ''}`}
                  onClick={() => selectLevel(l.id)}
                  title={pick(l.title, lang)}
                >
                  <span className="mono node-no">{l.no}</span>
                  <span className="node-stars mono">{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</span>
                </button>
              )
            })}
          </div>

          <div className="workbench">
            <div className="col-brief">
              <div className="brief-head">
                <p className="eyebrow mono">{level.id} / {t(lang, 'level')} {level.no} · DIFF {level.difficulty}</p>
                <h2>{pick(level.title, lang)}</h2>
                <p className="brief-sub">{pick(level.subtitle, lang)}</p>
              </div>

              <div className="brief-block">
                <h4 className="mono">{t(lang, 'userInput')}</h4>
                <p className="quote">{pick(level.request, lang)}</p>
              </div>
              <div className="brief-block">
                <h4 className="mono">CONTEXT / ENVIRONMENT</h4>
                <p>{pick(level.context, lang)}</p>
              </div>
              <div className="brief-block danger-block">
                <h4 className="mono">{t(lang, 'rawOutput')}</h4>
                <p className="mono small">{t(lang, 'rawOutputHint')}</p>
                <p className="raw-text">{richText(pick(level.raw, lang))}</p>
              </div>
              <button className="hint-toggle" onClick={() => setHintOpen(!hintOpen)}>
                <UiIcon name="info" size={15} /> {t(lang, 'hint')}
                <UiIcon name="chevron" size={14} className={hintOpen ? 'rot' : ''} />
              </button>
              {hintOpen && <div className="hint-box">{pick(level.hint, lang)}</div>}
            </div>

            <div className="col-core">
              <BrainCore installed={installed} temperature={temp} running={running} passed={evaluation ? evaluation.passed : null} />

              <div className="slot-section">
                <div className="slot-head">
                  <h3>{t(lang, 'slotTitle')}</h3>
                  <button className="icon-btn" onClick={() => { setInstalled([]); setResult(null) }} title={t(lang, 'reset')}>
                    <UiIcon name="reset" size={15} />
                  </button>
                </div>
                <div className="slots">
                  {Array.from({ length: level.slots }).map((_, i) => {
                    const id = installed[i]
                    const s = id ? SKILL_MAP[id] : null
                    return (
                      <div key={i} className={`slot ${s ? 'filled' : ''}`}>
                        {s ? (
                          <>
                            <SkillIcon name={s.icon} size={18} />
                            <span>{pick(s.name, lang)}</span>
                            <button className="slot-x" onClick={() => toggleSkill(id)} aria-label={t(lang, 'slotRemove')}>
                              <UiIcon name="close" size={13} />
                            </button>
                          </>
                        ) : (
                          <span className="mono slot-empty">0{i + 1} · {t(lang, 'slotEmpty')}</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              <TempSlider lang={lang} value={temp} onChange={changeTemp} />

              <button className="btn btn-primary run-btn" onClick={runInference} disabled={installed.length === 0 || running}>
                <UiIcon name="bolt" size={17} />
                {running ? t(lang, 'running') + '...' : t(lang, 'run')}
              </button>
              {installed.length === 0 && <p className="mono muted center small">{t(lang, 'noSlots')}</p>}

              {(running || evaluation) && (
                <div className={`result-card ${evaluation ? (evaluation.passed ? 'result-pass' : 'result-fail') : ''}`}>
                  {running ? (
                    <div className="infer-steps mono">
                      <span className="step">01 {lang === 'zh' ? '解析任务与约束' : 'Parse task & constraints'}</span>
                      <span className="step">02 {lang === 'zh' ? '注入技能与上下文' : 'Inject skills & context'}</span>
                      <span className="step">03 {lang === 'zh' ? '生成并校验输出' : 'Generate & validate output'}</span>
                    </div>
                  ) : (
                    <>
                      <div className="result-head">
                        <span className="mono badge">{evaluation.passed ? 'PASS' : 'FAIL'}</span>
                        <h3>{t(lang, evaluation.passed ? 'successTitle' : 'failTitle')}</h3>
                        {evaluation.passed && <span className="result-stars">{'★'.repeat(evaluation.stars)}{'☆'.repeat(3 - evaluation.stars)}</span>}
                      </div>
                      {evaluation.passed ? (
                        <div className="result-body">
                          <h4 className="mono">{t(lang, 'successOutput')}</h4>
                          <p className="output-text"><Typewriter text={pick(level.good, lang)} /></p>
                          <div className="theory-box">
                            <h4 className="mono">{t(lang, 'theory')}</h4>
                            <p>{pick(level.theory, lang)}</p>
                          </div>
                          {level.no < 8 && <button className="btn btn-ghost btn-sm" onClick={nextLevel}>{t(lang, 'nextLevel')} <UiIcon name="chevron" size={14} /></button>}
                        </div>
                      ) : (
                        <div className="result-body">
                          <h4 className="mono">{t(lang, 'failOutput')}</h4>
                          <p className="output-text fail-text">{richText(pick(level.raw, lang))}</p>
                          <div className="diag-list">
                            <h4 className="mono">{t(lang, 'diagnosis')}</h4>
                            {evaluation.diagnostics.map((d, i) => (
                              <div key={i} className={`diag-item diag-${d.type}`}>
                                <span className="mono diag-tag">{d.type.toUpperCase()}</span>
                                <div>
                                  {d.title && <b>{d.title} · </b>}
                                  {d.text}
                                </div>
                              </div>
                            ))}
                          </div>
                          {evaluation.specimenId && SPECIMEN_MAP[evaluation.specimenId] && (
                            <div className="specimen-unlock mono">
                              <UiIcon name="museum" size={15} /> {t(lang, 'unlockedSpecimen')}: {pick(SPECIMEN_MAP[evaluation.specimenId].name, lang)}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="col-deck">
              <SkillDeck lang={lang} installed={installed} onToggle={toggleSkill} full={level.slots} />
            </div>
          </div>
        </>
      ) : (
        <div className="sandbox-view">
          <div className="sandbox-intro">
            <p className="eyebrow mono">FREE PLAY / SANDBOX</p>
            <h2>{t(lang, 'sandboxTitle')}</h2>
            <p className="panel-desc">{t(lang, 'sandboxDesc')}</p>
            <div className="sb-scenarios">
              {SANDBOX_SCENARIOS.map((sc, i) => (
                <button key={sc.id} className={`sb-chip ${sbIndex === i ? 'on' : ''}`} onClick={() => { setSbIndex(i); setSbResult(null) }}>
                  {pick(sc.title, lang)}
                </button>
              ))}
            </div>
          </div>
          <div className="sandbox-grid">
            <div className="sandbox-left">
              <BrainCore installed={sbInstalled} temperature={sbTemp} running={sbRunning} />
              <TempSlider lang={lang} value={sbTemp} onChange={(v) => { setSbTemp(v); setSbResult(null) }} />
              <button className="btn btn-primary" disabled={sbInstalled.length === 0 || sbRunning} onClick={runSandbox}>
                <UiIcon name="spark" size={16} /> {sbRunning ? t(lang, 'running') + '...' : t(lang, 'sandboxRun')}
              </button>
              {sbResult && (
                <div className="sandbox-output">
                  <h4 className="mono">SIMULATED OUTPUT</h4>
                  <p>{richText(sbResult.text)}</p>
                  <h4 className="mono">ASSEMBLY NOTES</h4>
                  <ul>{sbResult.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
                </div>
              )}
            </div>
            <div className="sandbox-right">
              <SkillDeck
                lang={lang}
                installed={sbInstalled}
                full={12}
                onToggle={(id) => { setSbResult(null); setSbInstalled((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]) }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
