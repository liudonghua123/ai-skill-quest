import React from 'react'
import { SKILLS } from '../data/content.js'
import { SkillIcon } from './Icons.jsx'

// A radial "skill bus" — installed skills light up their node and feed the core.
export default function BrainCore({ installed = [], temperature = 0.2, running = false, passed = null }) {
  const set = new Set(installed)
  const size = 260
  const cx = size / 2
  const cy = size / 2
  const r = 96
  const hot = temperature >= 0.6

  return (
    <div className={`brain-core ${running ? 'is-running' : ''} ${passed === true ? 'is-pass' : ''} ${passed === false ? 'is-fail' : ''} ${hot ? 'is-hot' : ''}`}>
      <svg viewBox={`0 0 ${size} ${size}`} className="brain-svg">
        <defs>
          <radialGradient id="core-glow">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.42" />
            <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="118" fill="url(#core-glow)" className="core-aura" />
        <circle cx={cx} cy={cy} r={r} fill="none" className="core-ring-outer" strokeDasharray="2 7" />
        <circle cx={cx} cy={cy} r="56" fill="none" className="core-ring-inner" />
        <circle cx={cx} cy={cy} r="40" className="core-nucleus" />

        {SKILLS.map((skill, i) => {
          const angle = (i / SKILLS.length) * Math.PI * 2 - Math.PI / 2
          const x = cx + Math.cos(angle) * r
          const y = cy + Math.sin(angle) * r
          const active = set.has(skill.id)
          return (
            <g key={skill.id} className={`core-node ${active ? 'active' : ''}`}>
              <line x1={cx} y1={cy} x2={x} y2={y} className="core-link" />
              <circle cx={x} cy={y} r={active ? 7 : 4.5} className="core-dot" />
              {active && <circle cx={x} cy={y} r="12" className="core-pulse" />}
            </g>
          )
        })}

        <g className="core-center-mark">
          <path d={`M${cx - 14} ${cy} h28 M${cx} ${cy - 14} v28`} />
          <circle cx={cx} cy={cy} r="5" />
        </g>
      </svg>
      <div className="core-readout">
        <span className="mono">{String(installed.length).padStart(2, '0')} / 12</span>
        <span className="core-temp mono">T {temperature.toFixed(1)}</span>
      </div>
    </div>
  )
}

export function CoreBadgeIcon({ id, size = 16 }) {
  return <SkillIcon name={id} size={size} />
}
