import type { Widget } from '@/types'
import { WIDGET_CATALOG } from './widget-catalog'

export const DEFAULT_WIDGETS: Widget[] = [
  { id: 'w-hero', type: 'hero', props: structuredClone(WIDGET_CATALOG.hero.defaultProps) },
  { id: 'w-heading', type: 'heading', props: structuredClone(WIDGET_CATALOG.heading.defaultProps) },
  { id: 'w-datetime', type: 'datetime', props: structuredClone(WIDGET_CATALOG.datetime.defaultProps) },
  { id: 'w-venue', type: 'venue', props: structuredClone(WIDGET_CATALOG.venue.defaultProps) },
  { id: 'w-programme', type: 'programme', props: structuredClone(WIDGET_CATALOG.programme.defaultProps) },
  { id: 'w-map', type: 'map', props: structuredClone(WIDGET_CATALOG.map.defaultProps) },
  { id: 'w-menu', type: 'menu', props: structuredClone(WIDGET_CATALOG.menu.defaultProps) },
]
