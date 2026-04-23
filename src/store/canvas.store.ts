import { create } from 'zustand'

interface CanvasState {
  dropIndex: number | null
  draggingFrom: number | null
  setDropIndex: (i: number | null) => void
  setDraggingFrom: (i: number | null) => void
  resetDrag: () => void
}

export const useCanvasStore = create<CanvasState>((set) => ({
  dropIndex: null,
  draggingFrom: null,
  setDropIndex: (dropIndex) => set({ dropIndex }),
  setDraggingFrom: (draggingFrom) => set({ draggingFrom }),
  resetDrag: () => set({ dropIndex: null, draggingFrom: null }),
}))
