import type { WidgetType, WidgetProps } from './widget.types'

export interface WidgetCatalogEntry {
  id: WidgetType
  label: string
  tier: 'basic' | 'pro'
  icon: string
  category: string
  isStructural?: boolean
  defaultProps: WidgetProps
}

export interface Template {
  id: string
  name: string
  desc: string
  colors: string[]
  tier?: 'pro'
}

export interface GoogleFont {
  family: string
  category: 'serif' | 'script' | 'sans-serif'
}
