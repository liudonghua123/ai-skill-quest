import React from 'react'

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="backdrop-grid" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern id="forge-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" className="grid-line" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#forge-grid)" />
      </svg>

      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />

      <svg className="backdrop-circuit" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g className="circuit-lines">
          <path d="M-20 180H240l70 70h220" />
          <path d="M1460 260h-260l-60 60h-180" />
          <path d="M-20 720h180l90-90h200" />
          <path d="M1460 680h-220l-80-80h-160" />
          <path d="M620 -20v140l60 60v120" />
          <path d="M900 920V760l-60-60V600" />
        </g>
        <g className="circuit-nodes">
          <circle cx="530" cy="250" r="3" />
          <circle cx="960" cy="320" r="3" />
          <circle cx="470" cy="630" r="3" />
          <circle cx="1000" cy="600" r="3" />
          <circle cx="680" cy="180" r="2.5" />
          <circle cx="840" cy="700" r="2.5" />
        </g>
      </svg>
    </div>
  )
}
