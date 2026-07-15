'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLocale, locales, type Locale, type UIStrings, uiText } from './locale'

const STORAGE_KEY = 'everycoding-locale-v1'

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  ui: UIStrings
  locales: { code: Locale; label: string }[]
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  setLocale: () => {},
  ui: uiText[defaultLocale],
  locales,
})

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null
      if (stored && locales.some((item) => item.code === stored)) {
        setLocale(stored)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // ignore
    }
  }, [locale])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])

  const value = useMemo(
    () => ({ locale, setLocale, ui: uiText[locale], locales }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}
