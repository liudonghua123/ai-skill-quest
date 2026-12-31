import React from 'react'

// All icons are hand-built SVG; no emoji anywhere in the UI.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export function SkillIcon({ name, size = 22, className = '' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', className: `svg-icon ${className}`, ...base }
  switch (name) {
    case 'prompt':
      return <svg {...common}><path d="M4 6h16M4 11h10M4 16h13" /><path d="M17 15l3 3-3 3" /></svg>
    case 'fewshot':
      return <svg {...common}><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="7" rx="1.5" /><rect x="3" y="14" width="8" height="6" rx="1.5" /><path d="M14.5 17h5M17 14.5v5" /></svg>
    case 'cot':
      return <svg {...common}><circle cx="5" cy="6" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="18" r="2" /><path d="M6.8 7.4l3.6 3.2M13.8 13.4l3.6 3.2M7 18h5" /></svg>
    case 'rag':
      return <svg {...common}><path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" /><path d="M14 4v5h5M8 13h8M8 17h5" /></svg>
    case 'tool':
      return <svg {...common}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5 2-2.9Z" /></svg>
    case 'multimodal':
      return <svg {...common}><rect x="3" y="4" width="18" height="14" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="M4 16l5-4 3.5 3 3-2.5L20 16" /><path d="M9 21h6" /></svg>
    case 'memory':
      return <svg {...common}><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" /><path d="M8 11h8M8 15h5M12 5V3" /></svg>
    case 'schema':
      return <svg {...common}><path d="M8 4H5a1 1 0 0 0-1 1v4M16 4h3a1 1 0 0 1 1 1v4M8 20H5a1 1 0 0 1-1-1v-4M16 20h3a1 1 0 0 0 1-1v-4" /><path d="M9 12h6" /></svg>
    case 'context':
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9h6M7 12h10M7 15h4" /><path d="M17 9l2 2-2 2" /></svg>
    case 'guardrails':
      return <svg {...common}><path d="M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3Z" /><path d="M9 12l2 2 4-4" /></svg>
    case 'planning':
      return <svg {...common}><rect x="3" y="3" width="6" height="5" rx="1" /><rect x="15" y="3" width="6" height="5" rx="1" /><rect x="9" y="16" width="6" height="5" rx="1" /><path d="M6 8v4h12V8M12 12v4" /></svg>
    case 'hitl':
      return <svg {...common}><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /><path d="M18.5 5.5l1.5 1.5 2.5-2.5" /></svg>
    default:
      return <svg {...common}><circle cx="12" cy="12" r="8" /></svg>
  }
}

export function UiIcon({ name, size = 18, className = '' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', className: `svg-icon ${className}`, ...base }
  switch (name) {
    case 'play': return <svg {...common}><path d="M7 4l13 8-13 8V4Z" /></svg>
    case 'codex': return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" /></svg>
    case 'museum': return <svg {...common}><path d="M3 9l9-5 9 5M5 9v10M10 9v10M14 9v10M19 9v10M3 20h18" /></svg>
    case 'cert': return <svg {...common}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 20h8M12 17v3M7 9l2.5 2.5L13 8" /></svg>
    case 'settings': return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
    case 'star': return <svg {...common}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" /></svg>
    case 'bolt': return <svg {...common}><path d="M13 2L4 13h6l-1 9 9-11h-6l1-9Z" /></svg>
    case 'chevron': return <svg {...common}><path d="M9 5l7 7-7 7" /></svg>
    case 'close': return <svg {...common}><path d="M5 5l14 14M19 5L5 19" /></svg>
    case 'reset': return <svg {...common}><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5" /><path d="M4 4v4.5h4.5" /></svg>
    case 'info': return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
    case 'download': return <svg {...common}><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg>
    case 'copy': return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
    case 'spark': return <svg {...common}><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /><path d="M19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z" /></svg>
    default: return <svg {...common}><circle cx="12" cy="12" r="8" /></svg>
  }
}

export function SpecimenIcon({ shape, size = 48 }) {
  const common = { width: size, height: size, viewBox: '0 0 64 64', className: 'specimen-svg', ...base, strokeWidth: 1.5 }
  switch (shape) {
    case 'smear':
      return <svg {...common}><path d="M10 34c8-12 18-14 24-6s16 6 20-4" /><path d="M12 42c10-8 20-6 26 2s12 4 16-2" opacity=".6" /><circle cx="32" cy="32" r="12" strokeDasharray="3 4" /></svg>
    case 'fracture':
      return <svg {...common}><path d="M12 12l12 14-6 8 14 6-4 12" /><path d="M52 12L40 26l6 8-14 6 4 12" opacity=".6" /><path d="M28 32h8" /></svg>
    case 'hook':
      return <svg {...common}><path d="M22 14v22a10 10 0 0 0 20 0V22" /><path d="M42 22l-5-5M42 22l5-5" /><path d="M14 50h36" opacity=".5" /></svg>
    case 'runaway':
      return <svg {...common}><path d="M8 46c10 0 12-28 24-28s12 28 24 28" /><path d="M8 32h10l6-10 8 22 6-14 6 6h12" opacity=".6" /></svg>
    case 'blur':
      return <svg {...common}><rect x="10" y="14" width="44" height="36" rx="4" /><path d="M18 24h18M18 32h28M18 40h14" opacity=".4" /><path d="M40 20l12 24M52 20L40 44" /></svg>
    case 'fade':
      return <svg {...common}><rect x="8" y="18" width="48" height="28" rx="3" /><path d="M14 26h36M14 33h36M14 40h36" strokeDasharray="8 4" /><rect x="24" y="24" width="16" height="16" rx="2" opacity=".35" /></svg>
    case 'echo':
      return <svg {...common}><circle cx="24" cy="32" r="10" /><circle cx="24" cy="32" r="17" opacity=".5" /><circle cx="24" cy="32" r="24" opacity=".25" /><path d="M42 32h12" /></svg>
    default:
      return <svg {...common}><path d="M32 8l6 18 18 6-18 6-6 18-6-18-18-6 18-6 6-18Z" /><path d="M48 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" opacity=".6" /></svg>
  }
}
