import React, { useState } from 'react'
import { t, pick } from '../i18n.js'
import { UiIcon } from './Icons.jsx'

function getRank(totalStars) {
  if (totalStars >= 22) return 'S'
  if (totalStars >= 18) return 'A'
  if (totalStars >= 13) return 'B'
  return 'C'
}

export default function Certificate({ lang, progress }) {
  const [copied, setCopied] = useState(false)
  const stars = Object.values(progress.stars).reduce((a, b) => a + b, 0)
  const cleared = Object.keys(progress.stars).length
  const locked = cleared < 8
  const rank = getRank(stars)
  const rankKey = 'rank' + rank
  const date = new Date().toISOString().slice(0, 10)
  const accent = {
    cyan: '#4ee6d0', amber: '#f7b955', violet: '#a78bfa', coral: '#fb7185'
  }[progress.accent || 'cyan']

  const copyScore = async () => {
    const text = `SkillForge 2026 | ${t(lang, 'rank')}: ${rank} (${t(lang, rankKey)}) | ${stars}/24 ${t(lang, 'star')} | ${progress.specimens.length}/8 ${t(lang, 'specimens')}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { setCopied(false) }
  }

  const downloadPng = () => {
    const w = 1400, h = 900
    const c = document.createElement('canvas')
    c.width = w; c.height = h
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#0a0f1e'
    ctx.fillRect(0, 0, w, h)

    // subtle grid
    ctx.strokeStyle = 'rgba(255,255,255,0.045)'
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 56) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke() }
    for (let y = 0; y < h; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }

    // glow
    const grad = ctx.createRadialGradient(700, 320, 40, 700, 320, 520)
    grad.addColorStop(0, accent + '38')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    // frame
    ctx.strokeStyle = accent
    ctx.lineWidth = 2
    ctx.strokeRect(48, 48, w - 96, h - 96)
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'
    ctx.strokeRect(62, 62, w - 124, h - 124)

    // corner marks
    ctx.fillStyle = accent
    ;[[48, 48], [w - 48, 48], [48, h - 48], [w - 48, h - 48]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill()
    })

    ctx.textAlign = 'center'
    ctx.fillStyle = accent
    ctx.font = '500 22px "DM Mono", monospace'
    ctx.fillText('SKILLFORGE 2026 / CERTIFICATE OF COMPLETION', w / 2, 165)

    ctx.fillStyle = '#f2f6ff'
    ctx.font = '700 62px "Space Grotesk", "Microsoft YaHei", sans-serif'
    ctx.fillText(lang === 'zh' ? '2026 年度 AI 技能证书' : '2026 AI Skill Certificate', w / 2, 265)

    ctx.fillStyle = 'rgba(226,234,255,0.7)'
    ctx.font = '400 24px "Space Grotesk", "Microsoft YaHei", sans-serif'
    ctx.fillText(lang === 'zh' ? '8 项真实任务 · 12 张技能卡 · 可验证的 AI 能力栈' : '8 missions · 12 skill cards · a verifiable AI stack', w / 2, 320)

    ctx.fillStyle = accent
    ctx.font = '700 150px "Space Grotesk", sans-serif'
    ctx.fillText(rank, w / 2, 510)
    ctx.fillStyle = '#f2f6ff'
    ctx.font = '600 30px "Space Grotesk", "Microsoft YaHei", sans-serif'
    ctx.fillText(t(lang, rankKey), w / 2, 565)

    ctx.fillStyle = 'rgba(226,234,255,0.85)'
    ctx.font = '500 26px "DM Mono", monospace'
    ctx.fillText(`${stars} / 24 ${t(lang, 'star')}   ·   ${progress.specimens.length} / 8 ${t(lang, 'specimens')}   ·   ${date}`, w / 2, 680)

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'
    ctx.beginPath(); ctx.moveTo(420, 730); ctx.lineTo(980, 730); ctx.stroke()
    ctx.fillStyle = 'rgba(226,234,255,0.45)'
    ctx.font = '400 18px "DM Mono", monospace'
    ctx.fillText('ISSUED BY SKILLFORGE · 2026-12-31 EDITION', w / 2, 780)

    const a = document.createElement('a')
    a.href = c.toDataURL('image/png')
    a.download = `skillforge-2026-certificate-${rank}.png`
    a.click()
  }

  return (
    <section className="panel cert-panel">
      <header className="panel-head">
        <div>
          <p className="eyebrow mono">CONFIG / 04</p>
          <h2>{t(lang, 'certTitle')}</h2>
          <p className="panel-desc">{t(lang, 'certDesc')}</p>
        </div>
      </header>

      {locked ? (
        <div className="cert-locked">
          <div className="locked-ring mono">{cleared} / 8</div>
          <h3>{t(lang, 'locked')}</h3>
          <p>{t(lang, 'lockedDesc')}</p>
        </div>
      ) : (
        <div className="cert-content">
          <div className="cert-card">
            <div className="cert-top mono">SKILLFORGE 2026 / CERTIFICATE OF COMPLETION</div>
            <h3>{t(lang, 'certTitle')}</h3>
            <div className="cert-rank">{rank}<span>{t(lang, rankKey)}</span></div>
            <div className="cert-meta mono">
              <span>{stars} / 24 {t(lang, 'star')}</span>
              <span>{progress.specimens.length} / 8 {t(lang, 'specimens')}</span>
              <span>{t(lang, 'issued')}: {date}</span>
            </div>
            <div className="cert-foot mono">2026-12-31 EDITION · VERIFIABLE SKILL ASSEMBLY</div>
          </div>
          <div className="cert-actions">
            <button className="btn btn-primary" onClick={downloadPng}><UiIcon name="download" size={16} /> {t(lang, 'download')}</button>
            <button className="btn btn-ghost" onClick={copyScore}><UiIcon name="copy" size={16} /> {copied ? t(lang, 'copied') : t(lang, 'copyResult')}</button>
          </div>
        </div>
      )}
    </section>
  )
}
