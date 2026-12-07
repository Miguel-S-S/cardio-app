'use client'

import { useMemo, useSyncExternalStore } from 'react'

export type Appearance = { theme: 'light' | 'dark' | 'system'; primary: string; density: 'comfortable' | 'compact' }
export const defaults: Appearance = { theme: 'light', primary: '#2563eb', density: 'comfortable' }
const KEY = 'cardio-appearance'
const EVT = 'cardio-appearance-change'

const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener('storage', cb) }
}
const snapshot = () => localStorage.getItem(KEY) ?? ''
const serverSnapshot = () => ''

export function useAppearance(): [Appearance, (next: Appearance) => void] {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  const value = useMemo<Appearance>(() => ({ ...defaults, ...(raw ? JSON.parse(raw) : {}) }), [raw])
  const set = (next: Appearance) => {
    const d = document.documentElement
    d.dataset.theme = next.theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : next.theme
    d.dataset.density = next.density
    d.style.setProperty('--primary', next.primary)
    localStorage.setItem(KEY, JSON.stringify(next))
    window.dispatchEvent(new Event(EVT))
  }
  return [value, set]
}
