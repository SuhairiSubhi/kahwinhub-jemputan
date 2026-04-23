import { useEditorStore } from '@/store'
import { Topbar } from './Topbar'
import { LeftPanel } from './LeftPanel'
import { Canvas } from './Canvas'
import { RightPanel } from './RightPanel'
import { TemplateModal } from './TemplateModal'
import type { WidgetType } from '@/types'

export function EditorLayout() {
  const {
    tier, setTier, templateId, setTemplateId,
    widgets, selectedId, setSelectedId,
    device, setDevice, zoom, setZoom,
    tab, setTab, templateModal, setTemplateModal,
    settings, updateSettings,
    addWidget, updateWidget, deleteWidget, duplicateWidget, reorderWidget,
  } = useEditorStore()

  const selected = widgets.find((w) => w.id === selectedId) || null

  return (
    <div className="app">
      <Topbar
        slug={settings.slug}
        templateId={templateId}
        device={device}
        setDevice={setDevice}
        zoom={zoom}
        setZoom={setZoom}
        onChangeTemplate={() => setTemplateModal(true)}
      />
      <div className="workspace">
        <LeftPanel
          tab={tab}
          setTab={setTab as (t: string) => void}
          tier={tier}
          setTier={setTier}
          widgets={widgets}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onAddWidget={(type) => addWidget(type as WidgetType)}
          onDeleteWidget={deleteWidget}
          templateId={templateId}
          setTemplateId={setTemplateId}
          settings={settings}
          setSettings={updateSettings}
        />
        <Canvas
          widgets={widgets}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          templateId={templateId}
          onDropWidget={(type, idx) => addWidget(type as WidgetType, idx)}
          onReorder={reorderWidget}
          onAddWidget={(type, idx) => addWidget(type as WidgetType, idx)}
          device={device}
          zoom={zoom}
        />
        <RightPanel
          widget={selected}
          onChange={updateWidget}
          onDelete={deleteWidget}
          onDuplicate={duplicateWidget}
        />
      </div>
      {templateModal && (
        <TemplateModal
          current={templateId}
          onPick={(id) => { setTemplateId(id); setTemplateModal(false) }}
          onClose={() => setTemplateModal(false)}
        />
      )}
    </div>
  )
}
