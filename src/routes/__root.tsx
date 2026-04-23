import { createRootRoute, Outlet } from '@tanstack/react-router'
import { useEditorStore } from '@/store'
import { useGoogleFonts } from '@/hooks/useGoogleFonts'
import { useCssVars } from '@/hooks/useCssVars'

function RootLayout() {
  const settings = useEditorStore((s) => s.settings)
  useGoogleFonts(settings.customFonts)
  useCssVars(settings.customTheme, settings.customFonts)
  return <Outlet />
}

export const Route = createRootRoute({
  component: RootLayout,
})
