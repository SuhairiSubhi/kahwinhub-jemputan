import type { Template } from '@/types'

export const TEMPLATES: Template[] = [
  { id: 'ivory', name: 'Ivory', desc: 'Elegant minimalist serif', colors: ['#FAF6F0', '#2A2622', '#8B6F4E'] },
  { id: 'botanical', name: 'Botanical', desc: 'Romantic cream & sage', colors: ['#F1EEE5', '#3C4A3F', '#6B8269'] },
  { id: 'editorial', name: 'Editorial', desc: 'Bold full-bleed modernist', colors: ['#0F0F0F', '#FFFFFF', '#C9A876'] },
  { id: 'custom', name: 'Custom', desc: 'Your colors · Pro', colors: ['#FFFFFF', '#111111', '#888888'], tier: 'pro' },
]

export const CUSTOM_PALETTES = [
  { name: 'Ivory Blush', colors: { bg: '#F5EDE5', ink: '#2E2520', accent: '#B68A6A' } },
  { name: 'Sage & Cream', colors: { bg: '#EFEBDD', ink: '#394238', accent: '#738C6B' } },
  { name: 'Midnight Noir', colors: { bg: '#0F0F12', ink: '#F0E9DD', accent: '#C9A876' } },
  { name: 'Dusty Rose', colors: { bg: '#F2E4E0', ink: '#3A262A', accent: '#C28A88' } },
  { name: 'Emerald', colors: { bg: '#EDE8D8', ink: '#1F3A2F', accent: '#4B7A58' } },
  { name: 'Indigo', colors: { bg: '#ECE9DF', ink: '#1A2440', accent: '#8B6FCC' } },
]
