import type { CSSProperties } from 'react'

const delay = (value: number): CSSProperties => ({ '--delay': value + 'ms' } as CSSProperties)

// Contornos orgánicos generados de forma determinista: sin geometría geográfica ficticia.
function contour(index: number) {
  const r = 92 + index * 15.5
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = i / 96 * Math.PI * 2
    const wave = 1 + .075 * Math.sin(t * 3 + index * .11) + .045 * Math.cos(t * 5 - index * .16)
    return [320 + Math.cos(t) * r * wave, 313 + Math.sin(t) * r * wave * .84]
  })
  return points.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ') + 'Z'
}
const contours = Array.from({ length: 15 }, (_, i) => contour(i))

export function CampaignMark() {
  return (
    <svg className="campaign-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="46" height="46" rx="15" stroke="currentColor" strokeOpacity=".45" />
      <path d="M24 35C7 24 11 12 19 15L24 20L29 15C37 12 41 24 24 35Z" fill="currentColor" />
      <circle cx="24" cy="10" r="3" fill="#F8D96A" />
    </svg>
  )
}

export function WelcomeArtwork() {
  return (
    <svg className="welcome-artwork" viewBox="0 0 640 640" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="welcome-disc"><circle cx="320" cy="320" r="242" /></clipPath>
        <pattern id="welcome-dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" fill="#20483C" opacity=".23" />
        </pattern>
      </defs>
      <g className="topography">
        {contours.map((d, i) => <path key={d} d={d} pathLength="1" className="contour-line" style={delay(40 + i * 43)} stroke="currentColor" strokeWidth={i % 4 === 0 ? 1.8 : 1} opacity={i % 4 === 0 ? .55 : .25} />)}
      </g>
      <g className="art-disc">
        <circle cx="320" cy="320" r="243" fill="#F7D66B" stroke="#F4E8C7" strokeWidth="2" />
        <g clipPath="url(#welcome-disc)">
          <rect x="68" y="68" width="504" height="504" fill="url(#welcome-dots)" />
          <path d="M64 360Q162 259 245 368T437 322T584 287V580H64Z" fill="#EC9E70" />
          <path d="M64 424Q186 320 320 422T580 378V580H64Z" fill="#E9B64F" />
          <path d="M52 505Q178 413 320 485T589 447V582H52Z" fill="#1F5B46" />
          <g stroke="#F9E6A9" strokeWidth="1.5" opacity=".6">
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={'M65 ' + (477 + i * 11) + 'Q201 ' + (376 + i * 11) + ' 337 ' + (476 + i * 11) + 'T596 ' + (443 + i * 11)} />)}
          </g>
        </g>
        <circle cx="320" cy="320" r="256" stroke="#F7D66B" strokeOpacity=".75" strokeDasharray="2 9" strokeWidth="2" />
        <g className="orbit-ring">
          <circle cx="320" cy="64" r="6" fill="#F7D66B" />
          <circle cx="320" cy="64" r="14" stroke="#F7D66B" opacity=".55" />
          <circle cx="320" cy="576" r="4" fill="#C9E6B1" />
        </g>
      </g>
      <g className="art-star art-star-one" style={delay(650)} transform="translate(510 130)">
        <path d="M0 -46L9 -9L46 0L9 9L0 46L-9 9L-46 0L-9 -9Z" fill="#F3F0DC" />
        <circle r="5" fill="#1F5B46" />
      </g>
      <g className="art-star art-star-two" style={delay(760)} transform="translate(104 440)">
        <path d="M0 -24L5 -5L24 0L5 5L0 24L-5 5L-24 0L-5 -5Z" fill="#F7D66B" />
      </g>
      <g className="date-stamp" transform="translate(118 139) rotate(-12)">
        <rect x="-53" y="-32" width="106" height="64" rx="4" fill="#F3F0DC" />
        <text x="0" y="-3" fill="#164638" textAnchor="middle" fontSize="28" fontWeight="800">10.12</text>
        <path d="M-39 6H39" stroke="#164638" />
        <text x="0" y="22" fill="#164638" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="3">2026</text>
      </g>
      <g className="art-cross" stroke="#EDEBCF" strokeWidth="2" strokeLinecap="round">
        <path d="M570 426V450M558 438H582M82 240V254M75 247H89" />
      </g>
    </svg>
  )
}

export function DignityArtwork() {
  return (
    <svg className="dignity-artwork" viewBox="0 0 640 640" fill="none" aria-hidden="true">
      <defs><clipPath id="dignity-disc"><circle cx="320" cy="320" r="245" /></clipPath></defs>
      <g className="topography">{contours.map((d, i) => <path key={d} d={d} pathLength="1" className="contour-line" style={delay(40 + i * 45)} stroke="currentColor" strokeWidth="1.5" opacity={.26} />)}</g>
      <g className="art-disc">
        <circle cx="320" cy="320" r="246" fill="#F5E8C8" />
        <g clipPath="url(#dignity-disc)">
          <path d="M74 200L568 440V578H74Z" fill="#ECA784" />
          <path d="M74 450L570 200V579H74Z" fill="#E3C05D" />
          <g fill="#214D40" className="dignity-people">
            {[0, 1, 2].map((n) => <g key={n} transform={'translate(' + (190 + n * 130) + ' 295)'} className="person" style={delay(300 + n * 120)}>
              <circle cy="-62" r="40" />
              <path d="M-58 101V22Q-58 -14 0 -14Q58 -14 58 22V101Z" />
              <path d="M-44 20L-78 50M44 20L78 50" stroke="#214D40" strokeWidth="23" strokeLinecap="round" />
            </g>)}
          </g>
          <text x="320" y="490" textAnchor="middle" fontSize="17" fontWeight="800" letterSpacing="5" fill="#214D40">DIGNIDAD · IGUALDAD</text>
        </g>
        <circle cx="320" cy="320" r="258" stroke="currentColor" opacity=".7" strokeDasharray="2 10" strokeWidth="2" />
        <g className="orbit-ring"><circle cx="320" cy="62" r="6" fill="currentColor" /></g>
      </g>
      <g className="art-star" style={delay(600)} transform="translate(516 130)"><path d="M0 -37L8 -8L37 0L8 8L0 37L-8 8L-37 0L-8 -8Z" fill="currentColor" /></g>
      <g className="date-stamp" transform="translate(133 128) rotate(-12)"><rect x="-55" y="-31" width="110" height="62" rx="4" fill="#214D40" /><text x="0" y="9" fontSize="29" fontWeight="800" textAnchor="middle" fill="#F5E8C8">1948</text></g>
    </svg>
  )
}
