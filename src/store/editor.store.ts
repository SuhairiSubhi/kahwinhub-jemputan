import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import type { Widget, WidgetType, SettingsState } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import { DEFAULT_WIDGETS } from '@/data/default-widgets'

const DEFAULT_SETTINGS: SettingsState = {
  slug: 'amelia-and-oliver',
  removeBranding: false,
  customTheme: { bg: '#F4EFE8', ink: '#2B2520', accent: '#A0825B', backgroundImage: null },
  customFonts: { serif: null, script: null, ui: null },
}

interface EditorState {
  // Persisted
  tier: 'basic' | 'pro'
  templateId: string
  widgets: Widget[]
  selectedId: string | null
  settings: SettingsState

  // Ephemeral
  device: 'mobile' | 'tablet' | 'desktop'
  zoom: number
  tab: 'widgets' | 'layers' | 'theme'
  templateModal: boolean

  // Actions
  setTier: (tier: 'basic' | 'pro') => void
  setTemplateId: (id: string) => void
  setSelectedId: (id: string | null) => void
  setDevice: (device: 'mobile' | 'tablet' | 'desktop') => void
  setZoom: (zoom: number) => void
  setTab: (tab: 'widgets' | 'layers' | 'theme') => void
  setTemplateModal: (open: boolean) => void
  updateSettings: (settings: SettingsState) => void
  addWidget: (typeId: WidgetType, atIndex?: number) => void
  updateWidget: (updated: Widget) => void
  deleteWidget: () => void
  duplicateWidget: () => void
  reorderWidget: (from: number, to: number) => void
}

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        tier: 'pro',
        templateId: 'ivory',
        widgets: DEFAULT_WIDGETS,
        selectedId: 'w-hero',
        settings: DEFAULT_SETTINGS,

        device: 'mobile',
        zoom: 0.7,
        tab: 'widgets',
        templateModal: true,

        setTier: (tier) => set({ tier }),
        setTemplateId: (templateId) => set({ templateId }),
        setSelectedId: (selectedId) => set({ selectedId }),
        setDevice: (device) => set({ device }),
        setZoom: (zoom) => set({ zoom }),
        setTab: (tab) => set({ tab }),
        setTemplateModal: (templateModal) => set({ templateModal }),
        updateSettings: (settings) => set({ settings }),

        addWidget: (typeId, atIndex) => {
          const { widgets, tier } = get()
          const def = WIDGET_CATALOG[typeId]
          if (!def) return
          if (def.tier === 'pro' && tier === 'basic') {
            alert('This is a Pro widget. Switch to Pro in the left panel to use it.')
            return
          }
          const w: Widget = {
            id: `w-${typeId}-${Date.now()}`,
            type: typeId,
            props: structuredClone(def.defaultProps),
          }
          const idx = atIndex === undefined ? widgets.length : atIndex
          const next = [...widgets.slice(0, idx), w, ...widgets.slice(idx)]
          set({ widgets: next, selectedId: w.id })
        },

        updateWidget: (updated) => {
          set((s) => ({ widgets: s.widgets.map((w) => w.id === updated.id ? updated : w) }))
        },

        deleteWidget: () => {
          const { widgets, selectedId } = get()
          const selected = widgets.find((w) => w.id === selectedId)
          if (!selected) return
          const def = WIDGET_CATALOG[selected.type]
          if (def?.isStructural) return
          const next = widgets.filter((w) => w.id !== selectedId)
          set({ widgets: next, selectedId: next[0]?.id || null })
        },

        duplicateWidget: () => {
          const { widgets, selectedId } = get()
          const selected = widgets.find((w) => w.id === selectedId)
          if (!selected) return
          const copy: Widget = {
            ...selected,
            id: `w-${selected.type}-${Date.now()}`,
            props: structuredClone(selected.props),
          }
          const idx = widgets.findIndex((w) => w.id === selectedId)
          set({
            widgets: [...widgets.slice(0, idx + 1), copy, ...widgets.slice(idx + 1)],
            selectedId: copy.id,
          })
        },

        reorderWidget: (from, to) => {
          if (from === to || from + 1 === to) return
          const next = [...get().widgets]
          const [moved] = next.splice(from, 1)
          const insertAt = to > from ? to - 1 : to
          next.splice(insertAt, 0, moved)
          set({ widgets: next })
        },
      }),
      {
        name: 'jemputan.builder.v1',
        partialize: (s) => ({
          tier: s.tier,
          templateId: s.templateId,
          widgets: s.widgets,
          selectedId: s.selectedId,
          settings: s.settings,
        }),
        onRehydrateStorage: () => (state) => {
          // After hydration, don't show the template modal if state was saved
          if (state) state.templateModal = false
        },
      }
    )
  )
)
