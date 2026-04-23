export interface CustomTheme {
  bg: string
  ink: string
  accent: string
  backgroundImage: string | null
}

export interface CustomFonts {
  serif: string | null
  script: string | null
  ui: string | null
}

export interface SettingsState {
  slug: string
  removeBranding: boolean
  customTheme: CustomTheme
  customFonts: CustomFonts
}
