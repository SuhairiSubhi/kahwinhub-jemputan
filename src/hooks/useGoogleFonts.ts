import { useEffect } from 'react'
import type { CustomFonts } from '@/types'

export function useGoogleFonts(customFonts: CustomFonts) {
  useEffect(() => {
    const families: string[] = []
    if (customFonts.serif) families.push(customFonts.serif.replace(/ /g, '+') + ':wght@400;500;600')
    if (customFonts.script) families.push(customFonts.script.replace(/ /g, '+'))
    if (customFonts.ui) families.push(customFonts.ui.replace(/ /g, '+') + ':wght@400;500;600')
    const link = document.getElementById('custom-font-link') as HTMLLinkElement | null
    if (link) {
      link.href = families.length
        ? `https://fonts.googleapis.com/css2?${families.map((f) => 'family=' + f).join('&')}&display=swap`
        : ''
    }
  }, [customFonts])
}
