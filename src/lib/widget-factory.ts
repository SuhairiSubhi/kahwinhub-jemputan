import type { Widget, WidgetType } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'

export function createWidget(type: WidgetType): Widget {
  const def = WIDGET_CATALOG[type]
  return {
    id: `w-${type}-${Date.now()}`,
    type,
    props: structuredClone(def.defaultProps),
  }
}
