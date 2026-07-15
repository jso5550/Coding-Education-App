'use client'

import { useLocale } from '@/lib/i18n'

export function LanguageSwitcher() {
  const { locale, setLocale, locales, ui } = useLocale()

  return (
    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
      <span className="sr-only">{ui.languageLabel}</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as typeof locale)}
        className="rounded-lg border border-border bg-background/90 px-2 py-1 text-sm text-foreground outline-none transition hover:border-foreground"
        aria-label={ui.languageLabel}
      >
        {locales.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  )
}
