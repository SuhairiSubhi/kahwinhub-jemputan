import type { Widget, MusicProps } from '@/types'
import { Section } from '@/components/ui/Section'
import { Globe } from '@/components/ui/icons'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function MusicEditor({ widget, update }: Props) {
  const props = widget.props as MusicProps
  return (
    <Section title="Background music">
      <div className="field">
        <label><Globe size={11} /> YouTube URL</label>
        <input className="input" value={props.youtubeUrl} onChange={(e) => update('youtubeUrl', e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
      </div>
      <div className="field"><label>Track name (shown on hover)</label><input className="input" value={props.trackName} onChange={(e) => update('trackName', e.target.value)} /></div>
      <div className="toggle-field">
        <div><div className="tf-label">Autoplay on load</div><div className="tf-desc">Opens the player on first interaction</div></div>
        <div className={`toggle ${props.autoplay ? 'on' : ''}`} onClick={() => update('autoplay', !props.autoplay)} />
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-tertiary)', lineHeight: 1.5, padding: 8, background: 'var(--bg-subtle)', borderRadius: 4 }}>
        Clicking the music button will display the YouTube video player (required by YouTube ToS).
      </div>
    </Section>
  )
}
