import type { Widget, SettingsState } from '@/types'
import { WidgetRenderer } from './WidgetRenderer'

interface Props {
  widgets: Widget[]
  templateId: string
  settings?: SettingsState
  style?: React.CSSProperties
}

export function InvitationRenderer({ widgets, templateId, settings, style }: Props) {
  const pageBg = settings?.customTheme?.backgroundImage
  const bgStyle = pageBg
    ? { backgroundImage: `url(${pageBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : undefined

  return (
    <div
      className={`invite-scroll tpl-${templateId}${pageBg ? ' has-page-bg' : ''}`}
      style={{ ...style, ...bgStyle }}
    >
      {widgets.map((w) => (
        <WidgetRenderer key={w.id} widget={w} template={templateId} allWidgets={widgets} />
      ))}
    </div>
  )
}
