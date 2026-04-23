import type { CountdownProps } from '@/types'
import { useCountdown } from '@/hooks/useCountdown'
import * as Icons from '@/components/ui/icons'

interface Props { props: CountdownProps; icon?: string }

function Pad2({ n }: { n: number }) { return <>{String(n).padStart(2, '0')}</> }

export function CountdownWidget({ props, icon }: Props) {
  const { d, h, m, s } = useCountdown(props.targetDate)
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg alt" id="section-countdown" style={cs}>
      <div style={{ textAlign: 'center' }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <div className="tpl-countdown">
          <div className="cd-box"><span className="cd-num">{d}</span><span className="cd-lbl">Days</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={h} /></span><span className="cd-lbl">Hrs</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={m} /></span><span className="cd-lbl">Min</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={s} /></span><span className="cd-lbl">Sec</span></div>
        </div>
      </div>
    </div>
  )
}
