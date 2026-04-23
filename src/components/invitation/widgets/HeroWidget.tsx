import type { CSSProperties } from 'react'
import type { HeroProps } from '@/types'

interface Props { props: HeroProps; template: string }

const ALIGN_MAP: Record<string, Pick<CSSProperties, 'justifyContent' | 'alignItems' | 'textAlign'>> = {
  'top-left':      { justifyContent: 'flex-start', alignItems: 'flex-start', textAlign: 'left' },
  'top-center':    { justifyContent: 'flex-start', alignItems: 'center',     textAlign: 'center' },
  'top-right':     { justifyContent: 'flex-start', alignItems: 'flex-end',   textAlign: 'right' },
  'center-left':   { justifyContent: 'center',     alignItems: 'flex-start', textAlign: 'left' },
  'center-center': { justifyContent: 'center',     alignItems: 'center',     textAlign: 'center' },
  'center-right':  { justifyContent: 'center',     alignItems: 'flex-end',   textAlign: 'right' },
  'bottom-left':   { justifyContent: 'flex-end',   alignItems: 'flex-start', textAlign: 'left' },
  'bottom-center': { justifyContent: 'flex-end',   alignItems: 'center',     textAlign: 'center' },
  'bottom-right':  { justifyContent: 'flex-end',   alignItems: 'flex-end',   textAlign: 'right' },
}

export function HeroWidget({ props, template }: Props) {
  const bg = props.backgroundImage
  const welcome = props.welcomeImage
  const first = props.brideName || 'Amelia'
  const second = props.groomName || 'Oliver'

  const align = ALIGN_MAP[props.align] ?? ALIGN_MAP['bottom-center']
  const cs: CSSProperties = {
    height: props.height || '100vh',
    minHeight: props.height || '100vh',
    ...(template === 'editorial'
      ? { alignItems: align.alignItems, textAlign: align.textAlign }
      : align),
    ...(props.textColor ? { color: props.textColor } : {}),
  }

  const overlayEl = <div className="hero-overlay" style={{ opacity: props.overlay ?? 0 }} />

  if (template === 'editorial') {
    return (
      <div className="hero" id="section-hero" style={cs}>
        <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : 'linear-gradient(135deg, #1a1a1a 0%, #2a2420 60%, #3a2e24 100%)' }} />
        {overlayEl}
        <div className="hero-top"><div className="pre">{props.preText || 'The wedding'}</div></div>
        <div className="hero-bottom">
          {welcome && <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />}
          <h1 className="couple">{first}<br /><span className="amp">& </span>{second}</h1>
          <div className="date-line"><span>{props.date || '14 June 2026'}</span><span>Kuala Lumpur</span></div>
        </div>
      </div>
    )
  }
  if (template === 'botanical') {
    return (
      <div className="hero" id="section-hero" style={cs}>
        <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : 'linear-gradient(180deg, #d8dcc9, #e8e3d6)' }} />
        {overlayEl}
        <div className="hero-content">
          <div className="pre">{props.preText || 'Together with their families'}</div>
          {welcome && <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />}
          <div className="couple-first">{first}</div>
          <div className="amp">&</div>
          <div className="couple-second">{second}</div>
          <div className="date-line">{props.date || '14 · 06 · 2026'}</div>
        </div>
      </div>
    )
  }
  return (
    <div className="hero" id="section-hero" style={cs}>
      <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : 'linear-gradient(180deg, #8a7258 0%, #3a2e24 100%)' }} />
      {overlayEl}
      <div className="hero-content">
        <div className="pre">{props.preText || 'The wedding of'}</div>
        {welcome && <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />}
        <div className="couple">{first}<span className="amp">&</span>{second}</div>
        <div className="date-line">{props.date || 'Saturday · 14 June 2026'}</div>
      </div>
    </div>
  )
}
