import React, { useEffect, useState } from 'react'
import { t } from '../i18n.js'

export default function Countdown({ lang }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const isLastDay = now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 31
  const target = new Date(2027, 0, 1, 0, 0, 0)
  const diff = Math.max(0, target - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className="countdown">
      <span className="countdown-label mono">
        {isLastDay ? (lang === 'zh' ? '2026 最后一天 · ' : 'LAST DAY OF 2026 · ') : ''}
        {diff > 0 ? t(lang, 'countdownLabel') : t(lang, 'countdownDone')}
      </span>
      {diff > 0 && (
        <div className="countdown-clock mono">
          <span>{pad(h)}</span><i>:</i><span>{pad(m)}</span><i>:</i><span>{pad(s)}</span>
        </div>
      )}
    </div>
  )
}
