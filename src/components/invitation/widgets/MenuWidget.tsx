import type { MenuProps, Widget } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import * as Icons from '@/components/ui/icons'

interface Props { props: MenuProps; allWidgets: Widget[] }

export function MenuWidget({ props, allWidgets }: Props) {
  const scrollTo = (targetType: string) => {
    const host = (document.activeElement?.closest('.invite-scroll') as HTMLElement)
      || document.querySelector('.invite-scroll') as HTMLElement
    if (!host) return
    const el = host.querySelector(`#section-${targetType}`) as HTMLElement | null
    if (el) host.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
  }

  const existingTypes = new Set((allWidgets || []).map((w) => w.type))
  const items = (props.items || []).filter((it) => existingTypes.has(it.targetType as Widget['type']))

  return (
    <nav className="tpl-menu">
      {items.map((it, i) => {
        const iconName = WIDGET_CATALOG[it.targetType]?.icon ?? it.icon
        const I = (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[iconName] || Icons.Layout
        return (
          <button key={i} onClick={() => scrollTo(it.targetType)} className="tpl-menu-item">
            <I size={15} />
            <span>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
