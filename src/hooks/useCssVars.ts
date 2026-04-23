import { useEffect } from 'react'
import type { CustomTheme, CustomFonts } from '@/types'

export function useCssVars(customTheme: CustomTheme, customFonts: CustomFonts) {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--ct-bg', customTheme.bg || '#FFFFFF')
    root.style.setProperty('--ct-ink', customTheme.ink || '#111111')
    root.style.setProperty('--ct-accent', customTheme.accent || '#888888')
    if (customFonts.serif) root.style.setProperty('--ct-font-serif', `'${customFonts.serif}', serif`)
    else root.style.removeProperty('--ct-font-serif')
    if (customFonts.script) root.style.setProperty('--ct-font-script', `'${customFonts.script}', cursive`)
    else root.style.removeProperty('--ct-font-script')
    if (customFonts.ui) root.style.setProperty('--ct-font-ui', `'${customFonts.ui}', sans-serif`)
    else root.style.removeProperty('--ct-font-ui')
  }, [customTheme, customFonts])
}
